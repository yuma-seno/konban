# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,722 | 1.9% | 69 | 1,848 | 3 | 18.5 |
| Last 30 days | 2,021 | 3% | 71 | 2,070 | 3 | 19.2 |
| Last year | 2,021 | 3% | 71 | 2,070 | 3 | 19.2 |
| All time | 2,021 | 3% | 71 | 2,070 | 3 | 19.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,960 |
| `failed` | 43 |
| `context_limit` | 18 |

## Last 7 days

160 sessions.

**Ran to an end without a report:** 37 of 155 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**227,881,879 tokens** over 169 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.2% of that prompt was served from cache**, over the 168 of 169 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,484,670 | 9,504,367 | 11,126,683 | 227,881,879 |
| messages per session | 132 | 212 | 388 | 473 | 20,671 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 33.8% |
| `engineer` | 52 | 32.5% |
| `atomaton` | 48 | 30% |
| `designer` | 6 | 3.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,887 | 78 | 61 | 2.7% |
| `read` | 1,410 | 19 | 0 | 1.3% |
| `grep` | 448 | 3 | 2 | 0.7% |
| `edit` | 369 | 6 | 0 | 1.6% |
| `fetch` | 351 | 61 | 0 | 17.4% |
| `write` | 269 | 6 | 0 | 2.2% |
| `get_check_runs` | 121 | 3 | 0 | 2.5% |
| `get_pr` | 115 | 0 | 0 | 0% |
| `commit_and_push` | 101 | 5 | 0 | 5% |
| `load_skill` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 93 | 0 | 0 | 0% |
| `get_issue` | 85 | 0 | 0 | 0% |
| `create_pr` | 80 | 3 | 0 | 3.8% |
| `list` | 80 | 0 | 0 | 0% |
| `glob` | 76 | 0 | 0 | 0% |
| `get_pr_reviews` | 72 | 0 | 0 | 0% |
| `get_issue_comments` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 64 | 0 | 0 | 0% |
| `get_branch` | 61 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 1 | 0 | 3% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 19 | 3 | 0 | 15.8% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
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
| `other` | 1,896 | 65.7% |
| `edit` | 618 | 21.4% |
| `search` | 178 | 6.2% |
| `open` | 122 | 4.2% |
| `verify` | 73 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 83 | 82.2% |
| `web-search` | 8 | 7.9% |
| `vector-design` | 3 | 3% |
| `pipeline-setup` | 2 | 2% |
| `visual-design` | 2 | 2% |
| `environment` | 1 | 1% |
| `invariant-shape` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last 30 days

177 sessions.

**Ran to an end without a report:** 39 of 168 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**252,314,160 tokens** over 187 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 186 of 187 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,102,601 | 9,504,367 | 11,126,683 | 252,314,160 |
| messages per session | 130 | 212 | 388 | 473 | 22,726 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 61 | 34.5% |
| `reviewer` | 58 | 32.8% |
| `atomaton` | 52 | 29.4% |
| `designer` | 6 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,434 | 129 | 72 | 3.8% |
| `read` | 1,545 | 22 | 0 | 1.4% |
| `grep` | 493 | 3 | 2 | 0.6% |
| `edit` | 428 | 6 | 0 | 1.4% |
| `fetch` | 400 | 61 | 0 | 15.3% |
| `write` | 392 | 6 | 0 | 1.5% |
| `get_check_runs` | 127 | 3 | 0 | 2.4% |
| `get_pr` | 125 | 0 | 0 | 0% |
| `commit_and_push` | 113 | 7 | 0 | 6.2% |
| `load_skill` | 113 | 0 | 0 | 0% |
| `get_issue` | 103 | 0 | 0 | 0% |
| `check_merge_readiness` | 97 | 0 | 0 | 0% |
| `list` | 96 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 0 | 0 | 0% |
| `create_pr` | 85 | 3 | 0 | 3.5% |
| `glob` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 76 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 21 | 3 | 0 | 14.3% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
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
| `other` | 2,299 | 66.9% |
| `edit` | 737 | 21.5% |
| `search` | 185 | 5.4% |
| `open` | 129 | 3.8% |
| `verify` | 84 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 94 | 83.2% |
| `web-search` | 8 | 7.1% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last year

177 sessions.

**Ran to an end without a report:** 39 of 168 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**252,314,160 tokens** over 187 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 186 of 187 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,102,601 | 9,504,367 | 11,126,683 | 252,314,160 |
| messages per session | 130 | 212 | 388 | 473 | 22,726 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 61 | 34.5% |
| `reviewer` | 58 | 32.8% |
| `atomaton` | 52 | 29.4% |
| `designer` | 6 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,434 | 129 | 72 | 3.8% |
| `read` | 1,545 | 22 | 0 | 1.4% |
| `grep` | 493 | 3 | 2 | 0.6% |
| `edit` | 428 | 6 | 0 | 1.4% |
| `fetch` | 400 | 61 | 0 | 15.3% |
| `write` | 392 | 6 | 0 | 1.5% |
| `get_check_runs` | 127 | 3 | 0 | 2.4% |
| `get_pr` | 125 | 0 | 0 | 0% |
| `commit_and_push` | 113 | 7 | 0 | 6.2% |
| `load_skill` | 113 | 0 | 0 | 0% |
| `get_issue` | 103 | 0 | 0 | 0% |
| `check_merge_readiness` | 97 | 0 | 0 | 0% |
| `list` | 96 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 0 | 0 | 0% |
| `create_pr` | 85 | 3 | 0 | 3.5% |
| `glob` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 76 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 21 | 3 | 0 | 14.3% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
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
| `other` | 2,299 | 66.9% |
| `edit` | 737 | 21.5% |
| `search` | 185 | 5.4% |
| `open` | 129 | 3.8% |
| `verify` | 84 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 94 | 83.2% |
| `web-search` | 8 | 7.1% |
| `pipeline-setup` | 3 | 2.7% |
| `vector-design` | 3 | 2.7% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## All time

184 sessions.

**Ran to an end without a report:** 39 of 168 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 7 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**252,314,160 tokens** over 187 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**88.6% of that prompt was served from cache**, over the 186 of 187 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 817,077 | 3,102,601 | 9,504,367 | 11,126,683 | 252,314,160 |
| messages per session | 129 | 207 | 388 | 473 | 22,746 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 67 | 36.4% |
| `reviewer` | 58 | 31.5% |
| `atomaton` | 52 | 28.3% |
| `designer` | 7 | 3.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,434 | 129 | 72 | 3.8% |
| `read` | 1,545 | 22 | 0 | 1.4% |
| `grep` | 493 | 3 | 2 | 0.6% |
| `edit` | 428 | 6 | 0 | 1.4% |
| `fetch` | 400 | 61 | 0 | 15.3% |
| `write` | 392 | 6 | 0 | 1.5% |
| `get_check_runs` | 127 | 3 | 0 | 2.4% |
| `get_pr` | 125 | 0 | 0 | 0% |
| `commit_and_push` | 113 | 7 | 0 | 6.2% |
| `load_skill` | 113 | 0 | 0 | 0% |
| `get_issue` | 103 | 0 | 0 | 0% |
| `check_merge_readiness` | 97 | 0 | 0 | 0% |
| `list` | 96 | 0 | 0 | 0% |
| `get_issue_comments` | 87 | 0 | 0 | 0% |
| `create_pr` | 85 | 3 | 0 | 3.5% |
| `glob` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 76 | 0 | 0 | 0% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 23 | 0 | 0 | 0% |
| `update_pr` | 21 | 3 | 0 | 14.3% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 3 | 0 | 33.3% |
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
| `other` | 2,299 | 66.9% |
| `edit` | 737 | 21.5% |
| `search` | 185 | 5.4% |
| `open` | 129 | 3.8% |
| `verify` | 84 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 94 | 83.2% |
| `web-search` | 8 | 7.1% |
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
