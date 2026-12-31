# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-31.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 4 | 0% | 191 | 302 | 25 | 7.6 |
| Last 30 days | 2,338 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,338 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,338 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,275 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

4 sessions.

**Ran to an end without a report:** 0 of 4 sessions whose last run the core recorded as `completed` — 0%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,148,099 tokens** over 2 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**66% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,418,121 | 1,418,121 | 1,418,121 | 1,418,121 | 2,148,099 |
| messages per session | 59 | 65 | 65 | 65 | 186 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 2 | 50% |
| `reviewer` | 2 | 50% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 51 | 0 | 0 | 0% |
| `bash` | 12 | 0 | 0 | 0% |
| `grep` | 8 | 0 | 0 | 0% |
| `load_skill` | 4 | 0 | 0 | 0% |
| `check_merge_readiness` | 2 | 0 | 0 | 0% |
| `commit_and_push` | 2 | 0 | 0 | 0% |
| `get_issue_comments` | 2 | 0 | 0 | 0% |
| `get_pr_diff` | 1 | 0 | 0 | 0% |
| `search_issues` | 1 | 0 | 0 | 0% |
| `update_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6 | 50% |
| `edit` | 3 | 25% |
| `search` | 3 | 25% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 4 | 100% |

## Last 30 days

308 sessions.

**Ran to an end without a report:** 75 of 299 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**458,339,604 tokens** over 329 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 328 of 329 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,484,670 | 9,636,881 | 11,126,683 | 458,339,604 |
| messages per session | 112 | 219 | 388 | 620 | 36,307 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 113 | 36.7% |
| `engineer` | 105 | 34.1% |
| `atomaton` | 75 | 24.4% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,179 | 237 | 138 | 3.8% |
| `read` | 3,050 | 41 | 0 | 1.3% |
| `grep` | 1,044 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 214 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 205 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 167 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 140 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 58 | 5 | 0 | 8.6% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 35 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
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
| `other` | 3,966 | 64.2% |
| `edit` | 1,088 | 17.6% |
| `search` | 683 | 11.1% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 142 | 85% |
| `web-search` | 8 | 4.8% |
| `vector-design` | 6 | 3.6% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

308 sessions.

**Ran to an end without a report:** 75 of 299 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**458,339,604 tokens** over 329 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 328 of 329 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,484,670 | 9,636,881 | 11,126,683 | 458,339,604 |
| messages per session | 112 | 219 | 388 | 620 | 36,307 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 113 | 36.7% |
| `engineer` | 105 | 34.1% |
| `atomaton` | 75 | 24.4% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,179 | 237 | 138 | 3.8% |
| `read` | 3,050 | 41 | 0 | 1.3% |
| `grep` | 1,044 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 214 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 205 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 167 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 140 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 58 | 5 | 0 | 8.6% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 35 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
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
| `other` | 3,966 | 64.2% |
| `edit` | 1,088 | 17.6% |
| `search` | 683 | 11.1% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 142 | 85% |
| `web-search` | 8 | 4.8% |
| `vector-design` | 6 | 3.6% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

328 sessions.

**Ran to an end without a report:** 75 of 299 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 20 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**458,339,604 tokens** over 329 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 328 of 329 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,484,670 | 9,636,881 | 11,126,683 | 458,339,604 |
| messages per session | 106 | 217 | 388 | 620 | 36,408 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 121 | 36.9% |
| `engineer` | 116 | 35.4% |
| `atomaton` | 75 | 22.9% |
| `designer` | 13 | 4% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,179 | 237 | 138 | 3.8% |
| `read` | 3,050 | 41 | 0 | 1.3% |
| `grep` | 1,044 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 214 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 205 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 167 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 140 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 58 | 5 | 0 | 8.6% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 35 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate` | 11 | 0 | 0 | 0% |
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
| `other` | 3,966 | 64.2% |
| `edit` | 1,088 | 17.6% |
| `search` | 683 | 11.1% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 142 | 85% |
| `web-search` | 8 | 4.8% |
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
| `atomaton-github-mcp/check_merge_readiness` | 1 | 8 | 8.0 | `api repos/:repo/actions/runs` 1, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1, `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/check-runs` 1, `api repos/:repo/compare/main...266aaaab3882e1542250880af687a2120d1811da` 1, `api repos/:repo/issues/:n/comments` 1, `api repos/:repo/pulls/:n/files` 1, `api repos/:repo/rules/branches/main` 1, `pr view` 1 |
| `atomaton-github-mcp/commit_and_push` | 1 | 5 | 5.0 | `api repos/:repo/issues/:n/comments` 1, `api repos/:repo/pulls/:n/files` 1, `pr list` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_issue_comments` | 1 | 3 | 3.0 | `api graphql` 2, `issue view` 1 |
| `atomaton-github-mcp/get_pr` | 1 | 1 | 1.0 | `pr view` 1 |
| `atomaton-github-mcp/get_pr_diff` | 1 | 1 | 1.0 | `api repos/:repo/pulls/:n` 1 |
| `atomaton-files-mcp/read` | 92 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 8 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 83 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Validate PR | `release download` | 12 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/21c795449380474a43e7903292f4cb5d1d476ab5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/fad9abd0ff7ecb6b258293db27e157ba56418d5a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `issue list` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/3ac0f7b0aa139a22a7896bbabc5c793e8caa37f3...21c795449380474a43e7903292f4cb5d1d476ab5` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/3ac0f7b0aa139a22a7896bbabc5c793e8caa37f3...fad9abd0ff7ecb6b258293db27e157ba56418d5a` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/21c795449380474a43e7903292f4cb5d1d476ab5/statuses` | 1 |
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

Total: 126 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-31 12:00 | 3 | 56 | 0 | Atomaton Patrol: 54, Atomaton New Release: 2 |
| 2026-12-31 13:00 | 3 | 54 | 0 | Atomaton Patrol: 52, Atomaton New Release: 2 |
| 2026-12-31 14:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2026-12-31 15:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2026-12-31 16:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2026-12-31 17:00 | 5 | 106 | 15 | Atomaton Patrol: 23, Atomaton Validate PR: 83 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-31 12:00 | 4987 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 13:00 | 4985 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 14:00 | 4990 / 5000 | 4998 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 15:00 | 4988 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 16:00 | 4985 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 17:00 | 4997 / 5000 | 4984 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52961428121#1** |  |  | 33 | 0 | 3 | 4 |
| 52961428121 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52961428121 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52961428121 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52961428121 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52961428121 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52961428121 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52961428121 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52961428121 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52961428121 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52961428121 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52961428121 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52961680281#1** |  |  | 2 | 0 |  |  |
| 52961680281 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52961680281 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52965619204#1** |  |  | 21 | 0 | 5 | 0 |
| 52965619204 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52965619204 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52965619204 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52965619204 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52965619204 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52965619204 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 52965619204 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52965619204 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52965619204 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52965619204 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52969657652#1** |  |  | 32 | 0 | 2 | 2 |
| 52969657652 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52969657652 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52969657652 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52969657652 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52969657652 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52969657652 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52969657652 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52969657652 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52969657652 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52969657652 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52969788939#1** |  |  | 2 | 0 |  |  |
| 52969788939 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52969788939 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52973789628#1** |  |  | 20 | 0 | 7 | 4 |
| 52973789628 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52973789628 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52973789628 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52973789628 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52973789628 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52973789628 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52973789628 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52973789628 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52973789628 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52973789628 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52978281555#1** |  |  | 33 | 0 | 3 | 0 |
| 52978281555 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52978281555 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52978281555 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52978281555 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52978281555 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52978281555 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52978281555 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52978281555 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52978281555 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52978281555 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52978281555 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52978410620#1** |  |  | 2 | 0 |  |  |
| 52978410620 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52978410620 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52982480324#1** |  |  | 20 | 0 | 6 | 1 |
| 52982480324 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52982480324 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52982480324 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52982480324 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52982480324 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52982480324 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52982480324 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52982480324 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52982480324 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52982480324 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52987015743#1** |  |  | 34 | 0 | 6 | 3 |
| 52987015743 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52987015743 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52987015743 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52987015743 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52987015743 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52987015743 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52987015743 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52987015743 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52987015743 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52987015743 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52987015743 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52987164243#1** |  |  | 2 | 0 |  |  |
| 52987164243 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52987164243 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52991373746#1** |  |  | 19 | 0 | 6 | 0 |
| 52991373746 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52991373746 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52991373746 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52991373746 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52991373746 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52991373746 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52991373746 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52991373746 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52991373746 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52991373746 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52996074709#1** |  |  | 33 | 0 | 4 | 6 |
| 52996074709 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52996074709 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52996074709 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52996074709 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52996074709 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52996074709 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52996074709 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52996074709 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52996074709 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52996074709 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52996074709 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52996186865#1** |  |  | 2 | 0 |  |  |
| 52996186865 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52996186865 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53000284650#1** |  |  | 20 | 0 | 8 | 2 |
| 53000284650 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53000284650 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53000284650 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53000284650 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53000284650 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53000284650 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53000284650 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53000284650 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53000284650 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53000284650 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53004821276#1** |  |  | 23 | 0 | 3 | 8 |
| 53004821276 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53004821276 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53004821276 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53004821276 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53004821276 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53004821276 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53004821276 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53005136750#1** |  |  | 14 | 1 |  |  |
| 53005136750 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `api repos/:repo/commits/21c795449380474a43e7903292f4cb5d1d476ab5/check-runs` | 2 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `api repos/:repo/compare/3ac0f7b0aa139a22a7896bbabc5c793e8caa37f3...21c795449380474a43e7903292f4cb5d1d476ab5` | 1 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53005136750 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53005625281#1** |  |  | 28 | 7 |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/commits/21c795449380474a43e7903292f4cb5d1d476ab5/check-runs` | 2 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/commits/21c795449380474a43e7903292f4cb5d1d476ab5/statuses` | 1 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/compare/3ac0f7b0aa139a22a7896bbabc5c793e8caa37f3...21c795449380474a43e7903292f4cb5d1d476ab5` | 1 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53005625281 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53006151354#1** |  |  | 14 | 1 |  |  |
| 53006151354 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `api repos/:repo/commits/fad9abd0ff7ecb6b258293db27e157ba56418d5a/check-runs` | 2 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `api repos/:repo/compare/3ac0f7b0aa139a22a7896bbabc5c793e8caa37f3...fad9abd0ff7ecb6b258293db27e157ba56418d5a` | 1 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53006151354 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53006817992#1** |  |  | 27 | 6 |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/commits/fad9abd0ff7ecb6b258293db27e157ba56418d5a/check-runs` | 2 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/compare/3ac0f7b0aa139a22a7896bbabc5c793e8caa37f3...fad9abd0ff7ecb6b258293db27e157ba56418d5a` | 1 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53006817992 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
