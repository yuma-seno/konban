def sub(path, old, new):
    s = open(path, encoding="utf-8").read()
    assert s.count(old) == 1, (path, old)
    open(path, "w", encoding="utf-8").write(s.replace(old, new))

a = ".github/atomaton/agent-definitions/atomaton.md"
sub(a, "you are resumed when the environment issue closes as completed, so launch the children then.",
       "you are resumed when the environment issue closes. If it closed as completed, launch the children then; otherwise the resume says so, and you change the plan or ask a person.")
sub(a, "`merge_base_into_branch`, which also pushes, then", "`merge_base_into_branch`, then")

sub(".github/atomaton/skills/engineering/environment/SKILL.md",
"""When the environment issue is closed as completed, the
  machinery comments on the waiting issue and starts an agent on it again; closed any other
  way, the waiting issue is handed to a person.
""", """When the environment issue is closed, the machinery
  comments on the waiting issue and starts an agent on it again. If it was not completed, the
  comment says so: decide whether to go on without the fix or change the plan.
""")

sub(".github/atomaton/skills/delivery/pipeline-setup/SKILL.md",
"""working tree, so `bun test` reads the change in place with no credential in reach.
That is where a check that runs the project's own code belongs, which is why most
entries say nothing about secrets at all.
""", """working tree, so `bun test` reads the change in place with no credential in reach:
no `GH_TOKEN`. That is where a check that runs the project's own code belongs, which
is why most entries say nothing about secrets at all.

**That working tree is a checkout of one commit** (`fetch-depth: 1`): no tags, no
other branches. The secret scan fetches the history it reads by itself. A command
of yours that reads history (`git log`, `git blame`, `git describe`, a merge base)
has to fetch it, and can only on a public repository:
`git fetch --tags --unshallow origin`. On a private repository nothing can be
fetched; the job holds the history of HEAD and of the base branch (put there for the
scan), with no tags, no other branches, and file contents only for HEAD and this
branch's commits. A check that needs more belongs in `your_workflow`.
""")
