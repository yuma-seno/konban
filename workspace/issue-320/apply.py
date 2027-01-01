import json,re,sys
def sub(p,old,new,n=1):
    s=open(p).read()
    c=s.count(old)
    if c!=n: sys.exit(f"{p}: {c} matches for {old[:60]!r}")
    open(p,'w').write(s.replace(old,new))
A='.github/atomaton/'
sub(A+'agent-definitions/designer.md',"spends is the one `actions/checkout` left in the checkout's own `.git/config`.","spends is the run's `GH_TOKEN`, which the server declares; no checkout keeps one.")
p=A+'agent-definitions/reviewer.md'
s=open(p).read()
new="| `checks-missing` | a required check has not run on the head commit | do not retry the merge: call `hand_off_after_ci` with `on_green=\"reviewer\"`, `on_red` naming the agent the body's `Opened by` line names (`reviewer` when it names none), and a `report` saying which check is missing. It waits for CI on the head, then starts that agent. Do not write a `/reviewer` line instead: it can start you before any check exists |"
s,c=re.subn(r'(?m)^\| `checks-missing` \|.*$',lambda m:new,s); assert c==1
open(p,'w').write(s)
for d in ['delegate','delegate_large','delegate_readonly','delegate_readonly_large']:
    p=A+f'delegates/{d}/tools.yaml'
    s=open(p).read()
    s,c=re.subn(r'(?m)^( +)- run\n( +- )"\$\{ATOMATON_MACHINERY_ROOT:-\.\}',lambda m:f'{m[1]}- --config=/dev/null\n{m[1]}- --no-env-file\n{m[1]}- run\n{m[2]}"${{ATOMATON_MACHINERY_ROOT}}',s)
    print(d,c); open(p,'w').write(s)
p=A+'skills/delivery/pipeline-setup/SKILL.md'
sub(p,"environment:\n  setup_commands:\n","environment:\n  system_commands: []\n  setup_commands:\n")
sub(p,"**A pull request that adds a dependency needs nothing extra.**","`system_commands` run first, with `sudo`, in the default branch's tree: system\npackages, global installs, writes to `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`.\n`setup_commands` installs what a tree declares and, in an agent run, has none of\nthose.\n\n**A pull request that adds a dependency needs nothing extra.**")
sub(p,"System packages belong here too, and only here.","System packages belong in `system_commands`, and only there.")
sub(A+'skills/design/explainer-video/scripts/deps.mjs',"`environment.setup_commands` for a run","`environment.system_commands` for a run")
p=A+'skills/engineering/environment/SKILL.md'
sub(p,"and `environment.setup_commands` is read from the default branch. A fix","and `environment` is read from the default branch. A fix")
sub(p,"  setup_commands:\n    - sudo apt-get install -y libpq-dev\n","  system_commands:\n    - sudo apt-get install -y libpq-dev\n  setup_commands:\n")
sub(p,"`setup_commands` run on every job. Something","The two are separate stages. `system_commands` run first, with `sudo`, in the\ndefault branch's tree. `setup_commands` run after them in the work tree; in an\nagent run they have no `sudo` and cannot write `$HOME`, `$GITHUB_ENV` or\n`$GITHUB_PATH`. So a system package, a global install, or anything writing those\ngoes in `system_commands`. A `setup_commands` line that does one of those is\nmoved, not rewritten to get around it.\n\nBoth run on every job. Something")
sub(p,"**`reload_environment`.** It re-runs `environment.setup_commands` as a\nprivileged step against your current work tree, then starts a new run.","**`reload_environment`.** It runs both stages again, `setup_commands` against\nyour current work tree, then starts a new run.")
sub(p,"`environment.setup_commands` and nothing else, so a passing","the `environment` commands and nothing else, so a passing")
