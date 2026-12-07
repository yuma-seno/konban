// svg-render — the MCP server behind `render`: an SVG in, a PNG back inline.
//
// A designer's loop is write the vector, look at it, fix the vector, and until this
// server existed nothing in a run could paint a PNG: every designer run installed
// resvg and a Japanese font into /tmp for itself, which does not survive to the
// next run. It is declared under `tools.servers` in `.github/atomaton/config.yaml`.
//
// Written against the wire protocol rather than the MCP SDK: the SDK is bundled
// into the shipped servers' build output and is not a dependency of this
// repository, so this file speaks stdio JSON-RPC directly and stays readable as
// what it does.

import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const SERVER_INFO = { name: "svg-render", version: "0.1.0" };

// Newest first. An `initialize` naming one of these is answered in the dialect it
// was asked in; anything else gets the newest, which is what a client refuses or
// accepts on its own terms.
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"];

// Japanese text is the reason a font package is installed at all: the system fonts
// a runner carries have no CJK coverage, so `<text>` came out as tofu and the mark
// that set it could not be judged. `tools.packages` installs the package beside the
// machinery and node resolves it from there, however this file was reached.
//
// A missing package is not fatal -- a Latin mark still paints with the system
// fonts -- and the tool's own text result carries the face count, so a run that
// expected Japanese can see the difference rather than guess at a picture.
function discoverFontFaces(): string[] {
  try {
    const root = dirname(
      createRequire(import.meta.url).resolve("@expo-google-fonts/noto-sans-jp/package.json"),
    );
    const files: string[] = [];
    for (const entry of readdirSync(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      for (const name of readdirSync(join(root, entry.name))) {
        if (name.endsWith(".ttf")) files.push(join(root, entry.name, name));
      }
    }
    return files;
  } catch (error) {
    console.error(`svg-render: no Noto Sans JP faces (${(error as Error).message})`);
    return [];
  }
}

const FONT_FACES = discoverFontFaces();

type Content = { type: "text"; text: string } | { type: "image"; data: string; mimeType: string };
type ToolResult = { content: Content[]; isError?: boolean };

const RENDER_TOOL = {
  name: "render",
  description:
    "Paints an SVG to a PNG at the width given and returns the picture inline, so a " +
    "mark can be looked at and corrected. Japanese text renders, so a label may be " +
    "set as `<text>`; a wordmark still ships as paths.",
  inputSchema: {
    type: "object",
    properties: {
      svg: { type: "string", description: "The SVG source itself, not a path to it." },
      width: {
        type: "number",
        description:
          "Pixel width to paint at, which is the size being judged; the height follows " +
          "the viewBox.",
      },
      background: {
        type: "string",
        description:
          "CSS colour painted behind the drawing, so a transparent mark can be looked " +
          "at on the ground it will sit on.",
      },
      out: {
        type: "string",
        description:
          "Writes the PNG here too and returns the path -- deliver it with " +
          "`publish_draft`, whose `path` accepts it. Must be under /tmp.",
      },
    },
    required: ["svg", "width"],
  },
};

function failure(text: string): ToolResult {
  return { content: [{ type: "text", text }], isError: true };
}

// Writes only under /tmp. A PNG beside the draft it came from is a directory a run
// already keeps its work in; a PNG anywhere else is a file the work tree would
// carry into a commit, and a render is derived from the vector, which is the design.
function outPath(value: unknown): string | null {
  if (value === undefined) return null;
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error("`out` must be a path under /tmp, or left out.");
  }
  const path = resolve(value);
  if (!path.startsWith("/tmp/")) {
    throw new Error(`\`out\` must be a path under /tmp; ${path} is not. Nothing was written.`);
  }
  return path;
}

function render(args: Record<string, unknown>): ToolResult {
  const svg = args.svg;
  if (typeof svg !== "string" || svg.trim() === "") {
    return failure("`svg` must be the SVG source text itself.");
  }
  const width = args.width;
  if (typeof width !== "number" || !Number.isFinite(width) || width < 1) {
    return failure("`width` must be a pixel width of 1 or more.");
  }
  const background = args.background;
  if (background !== undefined && typeof background !== "string") {
    return failure("`background` must be a CSS colour, or left out.");
  }

  let png: Buffer;
  let height: number;
  try {
    const image = new Resvg(svg, {
      fitTo: { mode: "width", value: Math.round(width) },
      ...(typeof background === "string" && background.trim() !== "" ? { background } : {}),
      font: { fontFiles: FONT_FACES, loadSystemFonts: true },
    }).render();
    png = image.asPng();
    height = image.height;
  } catch (error) {
    return failure(`resvg could not paint this SVG: ${(error as Error).message}`);
  }

  let saved = "";
  try {
    const path = outPath(args.out);
    if (path) {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, png);
      saved = `; saved ${path}`;
    }
  } catch (error) {
    return failure((error as Error).message);
  }

  return {
    content: [
      {
        type: "text",
        text:
          `painted ${Math.round(width)}x${height} px, ${png.length} bytes, ` +
          `${FONT_FACES.length} font faces${saved}`,
      },
      { type: "image", data: png.toString("base64"), mimeType: "image/png" },
    ],
  };
}

function callTool(params: unknown): ToolResult {
  const call = (params ?? {}) as { name?: unknown; arguments?: unknown };
  if (call.name !== RENDER_TOOL.name) {
    return failure(`no tool named ${String(call.name)} here; this server offers \`render\`.`);
  }
  const args = call.arguments;
  return render(args && typeof args === "object" ? (args as Record<string, unknown>) : {});
}

function send(message: unknown): void {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function reply(id: unknown, result: unknown): void {
  send({ jsonrpc: "2.0", id, result });
}

function replyError(id: unknown, code: number, message: string): void {
  send({ jsonrpc: "2.0", id, error: { code, message } });
}

// A request is answered, a notification is not. Nothing here acts on a
// notification, so every one of them -- `notifications/initialized` included -- is
// the client saying something rather than asking.
function handle(line: string): void {
  let message: unknown;
  try {
    message = JSON.parse(line);
  } catch {
    replyError(null, -32700, "parse error");
    return;
  }
  if (!message || typeof message !== "object" || Array.isArray(message)) {
    replyError(null, -32600, "a JSON-RPC message must be an object");
    return;
  }

  const { id, method, params } = message as { id?: unknown; method?: unknown; params?: unknown };
  if (typeof method !== "string") {
    if (id !== undefined && id !== null) replyError(id, -32600, "no method named");
    return;
  }
  if (id === undefined || id === null) return;

  switch (method) {
    case "initialize": {
      const asked = (params as { protocolVersion?: unknown } | undefined)?.protocolVersion;
      reply(id, {
        protocolVersion:
          typeof asked === "string" && PROTOCOL_VERSIONS.includes(asked)
            ? asked
            : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
      });
      return;
    }
    case "ping":
      reply(id, {});
      return;
    case "tools/list":
      reply(id, { tools: [RENDER_TOOL] });
      return;
    case "tools/call":
      reply(id, callTool(params));
      return;
    default:
      replyError(id, -32601, `no method ${method}`);
  }
}

let buffered = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk: string) => {
  buffered += chunk;
  for (let newline = buffered.indexOf("\n"); newline !== -1; newline = buffered.indexOf("\n")) {
    const line = buffered.slice(0, newline).trim();
    buffered = buffered.slice(newline + 1);
    if (line !== "") handle(line);
  }
});
// The client closing the pipe is this server's whole lifetime: the event loop
// drains what is already written and the process ends on its own, with the exit
// code it started with.
process.stdin.on("end", () => {
  if (buffered.trim() !== "") handle(buffered.trim());
  buffered = "";
});
