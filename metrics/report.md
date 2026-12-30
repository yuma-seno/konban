# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3 | 0% | 99 | 191 | 13 | 7.6 |
| Last 30 days | 2,336 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,336 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,336 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,273 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

3 sessions.

**Ran to an end without a report:** 0 of 3 sessions whose last run the core recorded as `completed` — 0%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**512,939 tokens** over 1 run that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 512,939 | 512,939 | 512,939 | 512,939 | 512,939 |
| messages per session | 42 | 59 | 59 | 59 | 135 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 2 | 66.7% |
| `engineer` | 1 | 33.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 29 | 0 | 0 | 0% |
| `grep` | 10 | 0 | 0 | 0% |
| `bash` | 6 | 0 | 0 | 0% |
| `list` | 3 | 0 | 0 | 0% |
| `load_skill` | 3 | 0 | 0 | 0% |
| `check_merge_readiness` | 2 | 0 | 0 | 0% |
| `fetch` | 2 | 0 | 0 | 0% |
| `commit_and_push` | 1 | 0 | 0 | 0% |
| `get_issue_comments` | 1 | 0 | 0 | 0% |
| `get_pr` | 1 | 0 | 0 | 0% |
| `get_pr_diff` | 1 | 0 | 0 | 0% |
| `search_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `search` | 3 | 50% |
| `other` | 2 | 33.3% |
| `edit` | 1 | 16.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 3 | 100% |

## Last 30 days

306 sessions.

**Ran to an end without a report:** 75 of 297 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**456,191,505 tokens** over 327 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 326 of 327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,484,670 | 9,636,881 | 11,126,683 | 456,191,505 |
| messages per session | 113 | 219 | 388 | 620 | 36,214 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 112 | 36.6% |
| `engineer` | 104 | 34% |
| `atomaton` | 75 | 24.5% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,173 | 237 | 138 | 3.8% |
| `read` | 3,026 | 41 | 0 | 1.4% |
| `grep` | 1,039 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 213 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 204 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 165 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 139 | 0 | 0 | 0% |
| `get_pr_diff` | 124 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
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
| `other` | 3,962 | 64.2% |
| `edit` | 1,086 | 17.6% |
| `search` | 683 | 11.1% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 140 | 84.8% |
| `web-search` | 8 | 4.8% |
| `vector-design` | 6 | 3.6% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

306 sessions.

**Ran to an end without a report:** 75 of 297 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**456,191,505 tokens** over 327 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 326 of 327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,484,670 | 9,636,881 | 11,126,683 | 456,191,505 |
| messages per session | 113 | 219 | 388 | 620 | 36,214 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 112 | 36.6% |
| `engineer` | 104 | 34% |
| `atomaton` | 75 | 24.5% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,173 | 237 | 138 | 3.8% |
| `read` | 3,026 | 41 | 0 | 1.4% |
| `grep` | 1,039 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 213 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 204 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 165 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 139 | 0 | 0 | 0% |
| `get_pr_diff` | 124 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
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
| `other` | 3,962 | 64.2% |
| `edit` | 1,086 | 17.6% |
| `search` | 683 | 11.1% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 140 | 84.8% |
| `web-search` | 8 | 4.8% |
| `vector-design` | 6 | 3.6% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

321 sessions.

**Ran to an end without a report:** 75 of 297 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 15 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**456,191,505 tokens** over 327 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 326 of 327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 765,019 | 3,484,670 | 9,636,881 | 11,126,683 | 456,191,505 |
| messages per session | 108 | 217 | 388 | 620 | 36,290 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 115 | 35.8% |
| `reviewer` | 115 | 35.8% |
| `atomaton` | 75 | 23.4% |
| `designer` | 13 | 4% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,173 | 237 | 138 | 3.8% |
| `read` | 3,026 | 41 | 0 | 1.4% |
| `grep` | 1,039 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 213 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 204 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 165 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 139 | 0 | 0 | 0% |
| `get_pr_diff` | 124 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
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
| `other` | 3,962 | 64.2% |
| `edit` | 1,086 | 17.6% |
| `search` | 683 | 11.1% |
| `open` | 293 | 4.7% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 140 | 84.8% |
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

No tool call was recorded.

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 83 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Validate PR | `release download` | 12 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/be20ac30b15324c62bedd2f3af7840aa405f61c9/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `issue list` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/3bf0163eb7544770055efa1738664ea2416c75a0...266aaaab3882e1542250880af687a2120d1811da` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/3bf0163eb7544770055efa1738664ea2416c75a0...be20ac30b15324c62bedd2f3af7840aa405f61c9` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/be20ac30b15324c62bedd2f3af7840aa405f61c9/statuses` | 1 |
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
| 2026-12-30 13:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2026-12-30 14:00 | 3 | 56 | 0 | Atomaton Patrol: 54, Atomaton New Release: 2 |
| 2026-12-30 15:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2026-12-30 16:00 | 3 | 54 | 0 | Atomaton Patrol: 52, Atomaton New Release: 2 |
| 2026-12-30 17:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2026-12-30 18:00 | 5 | 106 | 15 | Atomaton Patrol: 23, Atomaton Validate PR: 83 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-30 13:00 | 4920 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 14:00 | 4987 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 15:00 | 4988 / 5000 | 4988 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 16:00 | 4993 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 17:00 | 4984 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 18:00 | 4997 / 5000 | 4993 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52755812342#1** |  |  | 33 | 0 | 3 | 4 |
| 52755812342 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52755812342 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52755812342 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52755812342 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52755812342 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52755812342 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52755812342 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52755812342 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52755812342 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52755812342 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52755812342 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52755897272#1** |  |  | 2 | 0 |  |  |
| 52755897272 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52755897272 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52760659221#1** |  |  | 20 | 0 | 4 | 0 |
| 52760659221 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52760659221 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52760659221 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52760659221 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52760659221 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52760659221 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52760659221 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52760659221 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52760659221 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52760659221 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52765948662#1** |  |  | 33 | 0 | 9 | 9 |
| 52765948662 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52765948662 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52765948662 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52765948662 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52765948662 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52765948662 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52765948662 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52765948662 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52765948662 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52765948662 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52765948662 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52766078770#1** |  |  | 2 | 0 |  |  |
| 52766078770 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52766078770 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52770941874#1** |  |  | 21 | 0 | 5 | 1 |
| 52770941874 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52770941874 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52770941874 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52770941874 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52770941874 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52770941874 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 52770941874 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52770941874 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52770941874 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52770941874 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52776367436#1** |  |  | 32 | 0 | 2 | 3 |
| 52776367436 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52776367436 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52776367436 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52776367436 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52776367436 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52776367436 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52776367436 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52776367436 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52776367436 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52776367436 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52776607474#1** |  |  | 2 | 0 |  |  |
| 52776607474 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52776607474 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52781722593#1** |  |  | 21 | 0 | 5 | 0 |
| 52781722593 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52781722593 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52781722593 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52781722593 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52781722593 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52781722593 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 52781722593 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52781722593 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52781722593 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52781722593 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52787426249#1** |  |  | 32 | 0 | 4 | 3 |
| 52787426249 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52787426249 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52787426249 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52787426249 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52787426249 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52787426249 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52787426249 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52787426249 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52787426249 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52787426249 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52787616897#1** |  |  | 2 | 0 |  |  |
| 52787616897 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52787616897 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52792662206#1** |  |  | 20 | 0 | 8 | 2 |
| 52792662206 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52792662206 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52792662206 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52792662206 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52792662206 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52792662206 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52792662206 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52792662206 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52792662206 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52792662206 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52798103447#1** |  |  | 33 | 0 | 4 | 2 |
| 52798103447 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52798103447 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52798103447 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52798103447 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52798103447 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52798103447 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52798103447 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52798103447 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52798103447 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52798103447 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52798103447 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52798314933#1** |  |  | 2 | 0 |  |  |
| 52798314933 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52798314933 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52803393016#1** |  |  | 20 | 0 | 4 | 2 |
| 52803393016 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52803393016 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52803393016 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52803393016 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 52803393016 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52803393016 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52803393016 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52803393016 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52803393016 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52803393016 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52809009965#1** |  |  | 23 | 0 | 3 | 5 |
| 52809009965 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52809009965 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52809009965 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52809009965 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 52809009965 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52809009965 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 52809009965 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52809415351#1** |  |  | 14 | 1 |  |  |
| 52809415351 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `api repos/:repo/commits/be20ac30b15324c62bedd2f3af7840aa405f61c9/check-runs` | 2 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `api repos/:repo/compare/3bf0163eb7544770055efa1738664ea2416c75a0...be20ac30b15324c62bedd2f3af7840aa405f61c9` | 1 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52809415351 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52809996709#1** |  |  | 28 | 7 |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/commits/be20ac30b15324c62bedd2f3af7840aa405f61c9/check-runs` | 2 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/commits/be20ac30b15324c62bedd2f3af7840aa405f61c9/statuses` | 1 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/compare/3bf0163eb7544770055efa1738664ea2416c75a0...be20ac30b15324c62bedd2f3af7840aa405f61c9` | 1 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52809996709 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52810881095#1** |  |  | 14 | 1 |  |  |
| 52810881095 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/check-runs` | 2 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `api repos/:repo/compare/3bf0163eb7544770055efa1738664ea2416c75a0...266aaaab3882e1542250880af687a2120d1811da` | 1 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52810881095 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52811395369#1** |  |  | 27 | 6 |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/check-runs` | 2 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/statuses` | 1 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/compare/3bf0163eb7544770055efa1738664ea2416c75a0...266aaaab3882e1542250880af687a2120d1811da` | 1 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52811395369 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
