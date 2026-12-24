# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 20 | 0% | 22 | 80 | 5 | 3.7 |
| Last 30 days | 2,334 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,334 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,334 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,271 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

13 sessions.

**Ran to an end without a report:** 4 of 13 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**831,287 tokens** over 6 runs that reported them, **99.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 140,488 | 253,592 | 253,592 | 253,592 | 831,287 |
| messages per session | 17 | 31 | 42 | 42 | 261 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 6 | 46.2% |
| `atomaton` | 4 | 30.8% |
| `engineer` | 3 | 23.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18 | 2 | 3 | 11.1% |
| `grep` | 12 | 0 | 0 | 0% |
| `create_pr` | 7 | 2 | 0 | 28.6% |
| `read` | 7 | 0 | 0 | 0% |
| `check_merge_readiness` | 6 | 0 | 0 | 0% |
| `request_close_issue` | 6 | 0 | 0 | 0% |
| `commit_and_push` | 4 | 0 | 0 | 0% |
| `merge_pr` | 4 | 0 | 0 | 0% |
| `list` | 3 | 0 | 0 | 0% |
| `create_sub_issue` | 2 | 0 | 0 | 0% |
| `edit` | 2 | 0 | 0 | 0% |
| `fetch` | 2 | 0 | 0 | 0% |
| `get_pr` | 2 | 0 | 0 | 0% |
| `glob` | 2 | 0 | 0 | 0% |
| `launch_sub_agent` | 2 | 0 | 0 | 0% |
| `get_pr_diff` | 1 | 0 | 0 | 0% |
| `load_skill` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6 | 33.3% |
| `edit` | 5 | 27.8% |
| `open` | 3 | 16.7% |
| `search` | 2 | 11.1% |
| `verify` | 2 | 11.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1 | 100% |

## Last 30 days

304 sessions.

**Ran to an end without a report:** 75 of 295 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,678,566 tokens** over 326 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 325 of 326 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 3,484,670 | 9,636,881 | 11,126,683 | 455,678,566 |
| messages per session | 113 | 219 | 388 | 620 | 36,121 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 111 | 36.5% |
| `engineer` | 103 | 33.9% |
| `atomaton` | 75 | 24.7% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,167 | 237 | 138 | 3.8% |
| `read` | 2,999 | 41 | 0 | 1.4% |
| `grep` | 1,036 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 212 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 203 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 163 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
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
| `search_issues` | 34 | 0 | 0 | 0% |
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
| `other` | 3,960 | 64.2% |
| `edit` | 1,085 | 17.6% |
| `search` | 680 | 11% |
| `open` | 293 | 4.8% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 138 | 84.7% |
| `web-search` | 8 | 4.9% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

304 sessions.

**Ran to an end without a report:** 75 of 295 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,678,566 tokens** over 326 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 325 of 326 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 3,484,670 | 9,636,881 | 11,126,683 | 455,678,566 |
| messages per session | 113 | 219 | 388 | 620 | 36,121 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 111 | 36.5% |
| `engineer` | 103 | 33.9% |
| `atomaton` | 75 | 24.7% |
| `designer` | 12 | 3.9% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,167 | 237 | 138 | 3.8% |
| `read` | 2,999 | 41 | 0 | 1.4% |
| `grep` | 1,036 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 212 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 203 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 163 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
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
| `search_issues` | 34 | 0 | 0 | 0% |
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
| `other` | 3,960 | 64.2% |
| `edit` | 1,085 | 17.6% |
| `search` | 680 | 11% |
| `open` | 293 | 4.8% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 138 | 84.7% |
| `web-search` | 8 | 4.9% |
| `vector-design` | 6 | 3.7% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

316 sessions.

**Ran to an end without a report:** 75 of 295 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**455,678,566 tokens** over 326 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 325 of 326 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 3,484,670 | 9,636,881 | 11,126,683 | 455,678,566 |
| messages per session | 109 | 218 | 388 | 620 | 36,182 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 114 | 36.1% |
| `reviewer` | 111 | 35.1% |
| `atomaton` | 75 | 23.7% |
| `designer` | 13 | 4.1% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,167 | 237 | 138 | 3.8% |
| `read` | 2,999 | 41 | 0 | 1.4% |
| `grep` | 1,036 | 15 | 2 | 1.4% |
| `edit` | 779 | 12 | 0 | 1.5% |
| `fetch` | 551 | 72 | 0 | 13.1% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 212 | 14 | 0 | 6.6% |
| `check_merge_readiness` | 203 | 0 | 0 | 0% |
| `get_pr` | 202 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `load_skill` | 163 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 138 | 0 | 0 | 0% |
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
| `search_issues` | 34 | 0 | 0 | 0% |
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
| `other` | 3,960 | 64.2% |
| `edit` | 1,085 | 17.6% |
| `search` | 680 | 11% |
| `open` | 293 | 4.8% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 138 | 84.7% |
| `web-search` | 8 | 4.9% |
| `vector-design` | 6 | 3.7% |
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

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 169 |
| Atomaton Validate PR | `pr view` | 33 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 13 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/8f51d95cbc784d1166bdd4e6c7e80db17b123541/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/953be0ede2076a0d9d7a61e4b9a5c476f81dd61f/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/b2be402883448d13c7654741896253fc5c64c210/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...8f51d95cbc784d1166bdd4e6c7e80db17b123541` | 5 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...953be0ede2076a0d9d7a61e4b9a5c476f81dd61f` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...b3dd9611abc05c94730011de6dd28881500f2f3e` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 117 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 63 |
| Atomaton Patrol | `api graphql` | 13 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `run list` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/b2be402883448d13c7654741896253fc5c64c210/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Check** | (all) | 27 |
| Atomaton Check | `run list` | 5 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `pr view` | 4 |
| Atomaton Check | `workflow run` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/8f51d95cbc784d1166bdd4e6c7e80db17b123541/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/953be0ede2076a0d9d7a61e4b9a5c476f81dd61f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b2be402883448d13c7654741896253fc5c64c210/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 1 |
| **Atomaton Update** | (all) | 16 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 13 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 13 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton PR Entry | `pr view` | 3 |
| Atomaton PR Entry | `run list` | 3 |
| Atomaton PR Entry | `workflow run` | 3 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 367 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 05:00 | 11 | 159 | 4 | Atomaton Patrol: 70, Atomaton Validate PR: 52, Atomaton PR Closed: 7, Atomaton Check: 8, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 06:00 | 11 | 127 | 5 | Atomaton Validate PR: 20, Atomaton Check: 7, Atomaton Deploy Entry: 1, Atomaton PR Entry: 6, Atomaton Patrol: 83, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 3 | 52 | 0 | Atomaton Patrol: 50, Atomaton New Release: 2 |
| 2026-12-24 08:00 | 11 | 160 | 4 | Atomaton Patrol: 71, Atomaton Validate PR: 52, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton Update: 18, Atomaton Deploy Entry: 1, Atomaton Check: 7, Atomaton New Release: 3 |
| 2026-12-24 09:00 | 16 | 200 | 8 | Atomaton Patrol: 73, Atomaton Validate PR: 80, Atomaton PR Closed: 7, Atomaton Deploy: 1, Atomaton Check: 13, Atomaton Deploy Entry: 1, Atomaton Update: 17, Atomaton New Release: 3, Atomaton PR Entry: 5 |
| 2026-12-24 10:00 | 23 | 329 | 23 | Atomaton Patrol: 117, Atomaton Validate PR: 142, Atomaton PR Closed: 7, Atomaton PR Entry: 8, Atomaton Check: 21, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 16, Atomaton Manual Comment: 13 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51561873876#1** |  |  | 16 | 0 |  |  |
| 51561873876 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51561873876 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51561873876 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `api repos/:repo/statuses/b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51561873876 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51561969891#1** |  |  | 18 | 1 |  |  |
| 51561969891 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51561969891 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 2 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51561969891 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51562300262#1** |  |  | 6 | 0 |  |  |
| 51562300262 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51562300262 | Atomaton Check / signal-validation | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 1 |  |  |  |
| 51562300262 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51562300262 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51562300262 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51562300262 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51562631882#1** |  |  | 35 | 3 |  |  |
| 51562631882 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51562631882 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 2 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/statuses` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/statuses` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...b3dd9611abc05c94730011de6dd28881500f2f3e` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51562631882 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51562900784#1** |  |  | 7 | 0 |  |  |
| 51562900784 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51562900784 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/b3dd9611abc05c94730011de6dd28881500f2f3e/check-runs` | 1 |  |  |  |
| 51562900784 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51562900784 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51562900784 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51562900784 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51562900784 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **51562902159#1** |  |  | 1 | 0 |  |  |
| 51562902159 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51562997072#1** |  |  | 1 | 0 |  |  |
| 51562997072 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51563260483#1** |  |  | 0 | 0 |  |  |
| **51563264078#1** |  |  | 4 | 0 |  |  |
| 51563264078 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51563264078 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |  |  |
| 51563264078 | Atomaton PR Entry / hand-off | `run list` | 1 |  |  |  |
| 51563264078 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51563326011#1** |  |  | 14 | 1 |  |  |
| 51563326011 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...953be0ede2076a0d9d7a61e4b9a5c476f81dd61f` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `api repos/:repo/commits/953be0ede2076a0d9d7a61e4b9a5c476f81dd61f/check-runs` | 2 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...953be0ede2076a0d9d7a61e4b9a5c476f81dd61f` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51563326011 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51563523032#1** |  |  | 7 | 0 |  |  |
| 51563523032 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51563523032 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51563523032 | Atomaton Check / signal-validation | `api repos/:repo/commits/953be0ede2076a0d9d7a61e4b9a5c476f81dd61f/check-runs` | 1 |  |  |  |
| 51563523032 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51563523032 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51563523032 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51563523032 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51564105331#1** |  |  | 23 | 3 |  |  |
| 51564105331 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...953be0ede2076a0d9d7a61e4b9a5c476f81dd61f` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `pr view` | 4 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/commits/953be0ede2076a0d9d7a61e4b9a5c476f81dd61f/check-runs` | 3 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...953be0ede2076a0d9d7a61e4b9a5c476f81dd61f` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| 51564105331 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51564701793#1** |  |  | 0 | 0 |  |  |
| **51564706221#1** |  |  | 4 | 0 |  |  |
| 51564706221 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51564706221 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |  |  |
| 51564706221 | Atomaton PR Entry / hand-off | `run list` | 1 |  |  |  |
| 51564706221 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51564776868#1** |  |  | 14 | 1 |  |  |
| 51564776868 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...8f51d95cbc784d1166bdd4e6c7e80db17b123541` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `api repos/:repo/commits/8f51d95cbc784d1166bdd4e6c7e80db17b123541/check-runs` | 2 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...8f51d95cbc784d1166bdd4e6c7e80db17b123541` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51564776868 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51564934297#1** |  |  | 8 | 0 |  |  |
| 51564934297 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51564934297 | Atomaton Check / signal-validation | `run list` | 2 |  |  |  |
| 51564934297 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51564934297 | Atomaton Check / signal-validation | `api repos/:repo/commits/8f51d95cbc784d1166bdd4e6c7e80db17b123541/check-runs` | 1 |  |  |  |
| 51564934297 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51564934297 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51564934297 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51565339692#1** |  |  | 20 | 3 |  |  |
| 51565339692 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...8f51d95cbc784d1166bdd4e6c7e80db17b123541` | 1 |  |  |  |
| 51565339692 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `pr view` | 4 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/commits/8f51d95cbc784d1166bdd4e6c7e80db17b123541/check-runs` | 3 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...8f51d95cbc784d1166bdd4e6c7e80db17b123541` | 1 |  |  |  |
| 51565339692 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51566576964#1** |  |  | 58 | 0 | 54 | 1 |
| 51566576964 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51566576964 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 50 |  |  |  |
| 51566576964 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51566576964 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51566576964 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51566576964 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51567842045#1** |  |  | 13 | 1 |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51567842045 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51567904706#1** |  |  | 18 | 6 |  |  |
| 51567904706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `api repos/:repo/commits/8f51d95cbc784d1166bdd4e6c7e80db17b123541/check-runs` | 2 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `api repos/:repo/compare/1e9548bb0bc4ce3be996ed2ee51b8fe67bf7cd9f...8f51d95cbc784d1166bdd4e6c7e80db17b123541` | 1 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51567904706 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
