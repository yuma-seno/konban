# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,704 | 1.9% | 69 | 1,848 | 3 | 19.0 |
| Last 30 days | 2,003 | 3% | 71 | 2,070 | 3 | 19.4 |
| Last year | 2,003 | 3% | 71 | 2,070 | 3 | 19.4 |
| All time | 2,003 | 3% | 71 | 2,070 | 3 | 19.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,942 |
| `failed` | 43 |
| `context_limit` | 18 |

## Last 7 days

152 sessions.

**Ran to an end without a report:** 33 of 147 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**213,650,587 tokens** over 162 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.9% of that prompt was served from cache**, over the 161 of 162 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 803,134 | 3,039,350 | 9,504,367 | 11,126,683 | 213,650,587 |
| messages per session | 132 | 207 | 388 | 473 | 19,855 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 52 | 34.2% |
| `engineer` | 48 | 31.6% |
| `atomaton` | 47 | 30.9% |
| `designer` | 5 | 3.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,681 | 77 | 61 | 2.9% |
| `read` | 1,343 | 17 | 0 | 1.3% |
| `grep` | 435 | 3 | 2 | 0.7% |
| `edit` | 349 | 6 | 0 | 1.7% |
| `fetch` | 341 | 59 | 0 | 17.3% |
| `write` | 223 | 6 | 0 | 2.7% |
| `get_check_runs` | 118 | 3 | 0 | 2.5% |
| `get_pr` | 112 | 0 | 0 | 0% |
| `load_skill` | 98 | 0 | 0 | 0% |
| `commit_and_push` | 94 | 5 | 0 | 5.3% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `get_issue` | 83 | 0 | 0 | 0% |
| `create_pr` | 76 | 3 | 0 | 3.9% |
| `glob` | 74 | 0 | 0 | 0% |
| `list` | 74 | 0 | 0 | 0% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 68 | 0 | 0 | 0% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_branch` | 61 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 1 | 0 | 3% |
| `publish_draft` | 19 | 0 | 0 | 0% |
| `update_pr` | 18 | 3 | 0 | 16.7% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate` | 6 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,750 | 65.3% |
| `edit` | 568 | 21.2% |
| `search` | 175 | 6.5% |
| `open` | 115 | 4.3% |
| `verify` | 73 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 80 | 81.6% |
| `web-search` | 8 | 8.2% |
| `vector-design` | 3 | 3.1% |
| `pipeline-setup` | 2 | 2% |
| `visual-design` | 2 | 2% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last 30 days

169 sessions.

**Ran to an end without a report:** 35 of 160 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**238,082,868 tokens** over 180 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 179 of 180 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 803,134 | 3,048,409 | 9,504,367 | 11,126,683 | 238,082,868 |
| messages per session | 130 | 212 | 388 | 473 | 21,910 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 57 | 33.7% |
| `reviewer` | 56 | 33.1% |
| `atomaton` | 51 | 30.2% |
| `designer` | 5 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,228 | 128 | 72 | 4% |
| `read` | 1,478 | 20 | 0 | 1.4% |
| `grep` | 480 | 3 | 2 | 0.6% |
| `edit` | 408 | 6 | 0 | 1.5% |
| `fetch` | 390 | 59 | 0 | 15.1% |
| `write` | 346 | 6 | 0 | 1.7% |
| `get_check_runs` | 124 | 3 | 0 | 2.4% |
| `get_pr` | 122 | 0 | 0 | 0% |
| `load_skill` | 110 | 0 | 0 | 0% |
| `commit_and_push` | 106 | 7 | 0 | 6.6% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `list` | 90 | 0 | 0 | 0% |
| `get_issue_comments` | 84 | 0 | 0 | 0% |
| `create_pr` | 81 | 3 | 0 | 3.7% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_pr_reviews` | 74 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 68 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `list_pr_review_comments` | 57 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `publish_draft` | 19 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,153 | 66.7% |
| `edit` | 687 | 21.3% |
| `search` | 182 | 5.6% |
| `open` | 122 | 3.8% |
| `verify` | 84 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 82.7% |
| `web-search` | 8 | 7.3% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last year

169 sessions.

**Ran to an end without a report:** 35 of 160 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**238,082,868 tokens** over 180 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 179 of 180 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 803,134 | 3,048,409 | 9,504,367 | 11,126,683 | 238,082,868 |
| messages per session | 130 | 212 | 388 | 473 | 21,910 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 57 | 33.7% |
| `reviewer` | 56 | 33.1% |
| `atomaton` | 51 | 30.2% |
| `designer` | 5 | 3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,228 | 128 | 72 | 4% |
| `read` | 1,478 | 20 | 0 | 1.4% |
| `grep` | 480 | 3 | 2 | 0.6% |
| `edit` | 408 | 6 | 0 | 1.5% |
| `fetch` | 390 | 59 | 0 | 15.1% |
| `write` | 346 | 6 | 0 | 1.7% |
| `get_check_runs` | 124 | 3 | 0 | 2.4% |
| `get_pr` | 122 | 0 | 0 | 0% |
| `load_skill` | 110 | 0 | 0 | 0% |
| `commit_and_push` | 106 | 7 | 0 | 6.6% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `list` | 90 | 0 | 0 | 0% |
| `get_issue_comments` | 84 | 0 | 0 | 0% |
| `create_pr` | 81 | 3 | 0 | 3.7% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_pr_reviews` | 74 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 68 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `list_pr_review_comments` | 57 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `publish_draft` | 19 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,153 | 66.7% |
| `edit` | 687 | 21.3% |
| `search` | 182 | 5.6% |
| `open` | 122 | 3.8% |
| `verify` | 84 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 82.7% |
| `web-search` | 8 | 7.3% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## All time

173 sessions.

**Ran to an end without a report:** 35 of 160 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**238,082,868 tokens** over 180 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.3% of that prompt was served from cache**, over the 179 of 180 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 803,134 | 3,048,409 | 9,504,367 | 11,126,683 | 238,082,868 |
| messages per session | 129 | 207 | 388 | 473 | 21,921 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 60 | 34.7% |
| `reviewer` | 56 | 32.4% |
| `atomaton` | 51 | 29.5% |
| `designer` | 6 | 3.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,228 | 128 | 72 | 4% |
| `read` | 1,478 | 20 | 0 | 1.4% |
| `grep` | 480 | 3 | 2 | 0.6% |
| `edit` | 408 | 6 | 0 | 1.5% |
| `fetch` | 390 | 59 | 0 | 15.1% |
| `write` | 346 | 6 | 0 | 1.7% |
| `get_check_runs` | 124 | 3 | 0 | 2.4% |
| `get_pr` | 122 | 0 | 0 | 0% |
| `load_skill` | 110 | 0 | 0 | 0% |
| `commit_and_push` | 106 | 7 | 0 | 6.6% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `list` | 90 | 0 | 0 | 0% |
| `get_issue_comments` | 84 | 0 | 0 | 0% |
| `create_pr` | 81 | 3 | 0 | 3.7% |
| `glob` | 81 | 0 | 0 | 0% |
| `get_pr_reviews` | 74 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 68 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `list_pr_review_comments` | 57 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `update_pr` | 20 | 3 | 0 | 15% |
| `publish_draft` | 19 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,153 | 66.7% |
| `edit` | 687 | 21.3% |
| `search` | 182 | 5.6% |
| `open` | 122 | 3.8% |
| `verify` | 84 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 82.7% |
| `web-search` | 8 | 7.3% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `on-demand-audit`
