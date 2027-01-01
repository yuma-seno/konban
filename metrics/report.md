# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2027-01-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 6 | 0% | 191 | 302 | 25 | 7.6 |
| Last 30 days | 2,340 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,340 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,340 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,277 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

6 sessions.

**Ran to an end without a report:** 0 of 6 sessions whose last run the core recorded as `completed` — 0%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**5,225,291 tokens** over 4 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**65.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,418,121 | 2,397,999 | 2,397,999 | 2,397,999 | 5,225,291 |
| messages per session | 60 | 91 | 91 | 91 | 337 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 3 | 50% |
| `reviewer` | 3 | 50% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 78 | 0 | 0 | 0% |
| `bash` | 26 | 1 | 0 | 3.8% |
| `grep` | 17 | 0 | 0 | 0% |
| `fetch` | 10 | 0 | 0 | 0% |
| `load_skill` | 6 | 0 | 0 | 0% |
| `get_issue_comments` | 4 | 0 | 0 | 0% |
| `check_merge_readiness` | 3 | 0 | 0 | 0% |
| `commit_and_push` | 3 | 0 | 0 | 0% |
| `search_issues` | 2 | 0 | 0 | 0% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate` | 1 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `get_pr` | 1 | 0 | 0 | 0% |
| `get_pr_diff` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 19 | 73.1% |
| `edit` | 4 | 15.4% |
| `search` | 3 | 11.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 6 | 100% |

## Last 30 days

310 sessions.

**Ran to an end without a report:** 75 of 301 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**461,416,796 tokens** over 331 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 330 of 331 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,482,260 | 9,636,881 | 11,126,683 | 461,416,796 |
| messages per session | 110 | 219 | 388 | 620 | 36,458 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 114 | 36.8% |
| `engineer` | 106 | 34.2% |
| `atomaton` | 75 | 24.2% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,193 | 238 | 138 | 3.8% |
| `read` | 3,077 | 41 | 0 | 1.3% |
| `grep` | 1,053 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 561 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 215 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 206 | 0 | 0 | 0% |
| `get_pr` | 203 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 169 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 142 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 59 | 5 | 0 | 8.5% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 36 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,979 | 64.2% |
| `edit` | 1,089 | 17.6% |
| `search` | 683 | 11% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 144 | 85.2% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.6% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

310 sessions.

**Ran to an end without a report:** 75 of 301 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**461,416,796 tokens** over 331 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 330 of 331 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,482,260 | 9,636,881 | 11,126,683 | 461,416,796 |
| messages per session | 110 | 219 | 388 | 620 | 36,458 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 114 | 36.8% |
| `engineer` | 106 | 34.2% |
| `atomaton` | 75 | 24.2% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,193 | 238 | 138 | 3.8% |
| `read` | 3,077 | 41 | 0 | 1.3% |
| `grep` | 1,053 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 561 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 215 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 206 | 0 | 0 | 0% |
| `get_pr` | 203 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 169 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 142 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 59 | 5 | 0 | 8.5% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 36 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,979 | 64.2% |
| `edit` | 1,089 | 17.6% |
| `search` | 683 | 11% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 144 | 85.2% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.6% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

331 sessions.

**Ran to an end without a report:** 75 of 301 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 21 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**461,416,796 tokens** over 331 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 330 of 331 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,482,260 | 9,636,881 | 11,126,683 | 461,416,796 |
| messages per session | 97 | 213 | 388 | 620 | 36,564 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 123 | 37.2% |
| `engineer` | 117 | 35.3% |
| `atomaton` | 75 | 22.7% |
| `designer` | 13 | 3.9% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,193 | 238 | 138 | 3.8% |
| `read` | 3,077 | 41 | 0 | 1.3% |
| `grep` | 1,053 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 561 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 215 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 206 | 0 | 0 | 0% |
| `get_pr` | 203 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 169 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 142 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 59 | 5 | 0 | 8.5% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 36 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,979 | 64.2% |
| `edit` | 1,089 | 17.6% |
| `search` | 683 | 11% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 144 | 85.2% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.6% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `diagram`
- `explainer-video`
- `object-design`
- `on-demand-audit`
- `project-bootstrap`
- `reference-repos`
- `screenshot`
- `testing`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-search-mcp/search_issues` | 1 | 23 | 23.0 | `api repos/:repo/issues/comments` 18, `api repos/:repo/issues` 4, `api rate_limit` 1 |
| `atomaton-github-mcp/commit_and_push` | 2 | 18 | 9.0 | `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 4, `api repos/:repo/pulls/:n/files` 2, `pr list` 2, `run list` 2, `workflow run` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/check_merge_readiness` | 2 | 16 | 8.0 | `api repos/:repo/actions/runs` 2, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `api repos/:repo/rules/branches/main` 2, `pr view` 2, `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/check-runs` 1, `api repos/:repo/commits/fad9abd0ff7ecb6b258293db27e157ba56418d5a/check-runs` 1, `api repos/:repo/compare/main...266aaaab3882e1542250880af687a2120d1811da` 1, `api repos/:repo/compare/main...fad9abd0ff7ecb6b258293db27e157ba56418d5a` 1 |
| `atomaton-github-mcp/update_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n` 3, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `pr edit` 1, `pr view` 1 |
| `atomaton-github-mcp/get_issue_comments` | 2 | 6 | 3.0 | `api graphql` 4, `issue view` 2 |
| `atomaton-github-mcp/get_pr_diff` | 3 | 3 | 1.0 | `api repos/:repo/pulls/:n` 3 |
| `atomaton-github-mcp/get_pr` | 2 | 2 | 1.0 | `pr view` 2 |
| `atomaton-github-mcp/get_pr_reviews` | 1 | 1 | 1.0 | `pr view` 1 |
| `atomaton-files-mcp/read` | 227 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 22 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 96 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `pr view` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/51dcb0b77527ddc52c3b7cef9196d290ca581002/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `issue list` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/a9b89d94ea15c91b68937344127a1a630afa87b1/check-runs` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/9a8f10a3c41cbd7dfb8e79935eda290407ce4b43...51dcb0b77527ddc52c3b7cef9196d290ca581002` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/9a8f10a3c41cbd7dfb8e79935eda290407ce4b43...a9b89d94ea15c91b68937344127a1a630afa87b1` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a9b89d94ea15c91b68937344127a1a630afa87b1/statuses` | 1 |
| **Atomaton Patrol** | (all) | 43 |
| Atomaton Patrol | `api graphql` | 14 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |

Total: 139 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2027-01-01 00:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 01:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 02:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 03:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 04:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 05:00 | 6 | 119 | 16 | Atomaton Patrol: 23, Atomaton Validate PR: 96 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2027-01-01 00:00 | 4993 / 5000 | 4993 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 01:00 | 4985 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 02:00 | 4988 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 03:00 | 4984 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 04:00 | 4989 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 05:00 | 4993 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **53060585902#1** |  |  | 2 | 0 |  |  |
| 53060585902 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53060585902 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53064627375#1** |  |  | 19 | 0 | 3 | 1 |
| 53064627375 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53064627375 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53064627375 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53064627375 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53064627375 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53064627375 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53064627375 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53064627375 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53064627375 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53064627375 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53066515726#1** |  |  | 33 | 0 | 4 | 4 |
| 53066515726 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53066515726 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53066515726 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53066515726 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53066515726 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53066515726 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53066515726 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53066515726 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53066515726 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53066515726 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53066515726 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53066595165#1** |  |  | 2 | 0 |  |  |
| 53066595165 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53066595165 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53069839600#1** |  |  | 20 | 0 | 4 | 0 |
| 53069839600 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53069839600 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53069839600 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53069839600 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53069839600 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53069839600 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53069839600 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53069839600 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53069839600 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53069839600 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53073405476#1** |  |  | 33 | 0 | 3 | 4 |
| 53073405476 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53073405476 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53073405476 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53073405476 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53073405476 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53073405476 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53073405476 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53073405476 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53073405476 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53073405476 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53073405476 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53073589090#1** |  |  | 2 | 0 |  |  |
| 53073589090 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53073589090 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53076532682#1** |  |  | 20 | 0 | 8 | 0 |
| 53076532682 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53076532682 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53076532682 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53076532682 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53076532682 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53076532682 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53076532682 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53076532682 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53076532682 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53076532682 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53079836137#1** |  |  | 34 | 0 | -12 | 4 |
| 53079836137 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53079836137 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53079836137 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53079836137 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53079836137 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53079836137 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53079836137 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53079836137 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53079836137 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53079836137 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53079836137 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53079980502#1** |  |  | 2 | 0 |  |  |
| 53079980502 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53079980502 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53083002492#1** |  |  | 19 | 0 | 3 | 0 |
| 53083002492 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53083002492 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53083002492 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53083002492 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53083002492 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53083002492 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53083002492 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53083002492 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53083002492 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53083002492 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53086031389#1** |  |  | 33 | 0 | 6 | 5 |
| 53086031389 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53086031389 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53086031389 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53086031389 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53086031389 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53086031389 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53086031389 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53086031389 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53086031389 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53086031389 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53086031389 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53086182252#1** |  |  | 2 | 0 |  |  |
| 53086182252 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53086182252 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53088997072#1** |  |  | 20 | 0 | 4 | 1 |
| 53088997072 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53088997072 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53088997072 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53088997072 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53088997072 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53088997072 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53088997072 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53088997072 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53088997072 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53088997072 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53092121636#1** |  |  | 23 | 0 | 3 | 3 |
| 53092121636 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53092121636 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53092121636 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53092121636 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53092121636 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53092121636 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53092121636 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53092298877#1** |  |  | 14 | 1 |  |  |
| 53092298877 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `api repos/:repo/commits/a9b89d94ea15c91b68937344127a1a630afa87b1/check-runs` | 2 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `api repos/:repo/compare/9a8f10a3c41cbd7dfb8e79935eda290407ce4b43...a9b89d94ea15c91b68937344127a1a630afa87b1` | 1 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53092298877 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53092569396#1** |  |  | 28 | 7 |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/commits/a9b89d94ea15c91b68937344127a1a630afa87b1/check-runs` | 2 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/commits/a9b89d94ea15c91b68937344127a1a630afa87b1/statuses` | 1 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/compare/9a8f10a3c41cbd7dfb8e79935eda290407ce4b43...a9b89d94ea15c91b68937344127a1a630afa87b1` | 1 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53092569396 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53093244648#1** |  |  | 14 | 1 |  |  |
| 53093244648 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `api repos/:repo/commits/51dcb0b77527ddc52c3b7cef9196d290ca581002/check-runs` | 2 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `api repos/:repo/compare/9a8f10a3c41cbd7dfb8e79935eda290407ce4b43...51dcb0b77527ddc52c3b7cef9196d290ca581002` | 1 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53093244648 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53093375359#1** |  |  | 13 | 1 |  |  |
| 53093375359 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `api repos/:repo/commits/51dcb0b77527ddc52c3b7cef9196d290ca581002/check-runs` | 2 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `api repos/:repo/compare/9a8f10a3c41cbd7dfb8e79935eda290407ce4b43...51dcb0b77527ddc52c3b7cef9196d290ca581002` | 1 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53093375359 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **53093542376#1** |  |  | 27 | 6 |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/commits/51dcb0b77527ddc52c3b7cef9196d290ca581002/check-runs` | 2 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/compare/9a8f10a3c41cbd7dfb8e79935eda290407ce4b43...51dcb0b77527ddc52c3b7cef9196d290ca581002` | 1 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53093542376 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
