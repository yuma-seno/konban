# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,697 | 1.9% | 69 | 1,848 | 3 | 19.0 |
| Last 30 days | 1,996 | 3.1% | 71 | 2,070 | 3 | 19.4 |
| Last year | 1,996 | 3.1% | 71 | 2,070 | 3 | 19.4 |
| All time | 1,996 | 3.1% | 71 | 2,070 | 3 | 19.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,935 |
| `failed` | 43 |
| `context_limit` | 18 |

## Last 7 days

151 sessions.

**Ran to an end without a report:** 33 of 146 sessions whose last run the core recorded as `completed` — 22.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**193,541,798 tokens** over 157 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.9% of that prompt was served from cache**, over the 156 of 157 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,905,367 | 9,504,367 | 11,126,683 | 193,541,798 |
| messages per session | 129 | 207 | 388 | 473 | 19,523 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 52 | 34.4% |
| `engineer` | 48 | 31.8% |
| `atomaton` | 47 | 31.1% |
| `designer` | 4 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,617 | 74 | 61 | 2.8% |
| `read` | 1,271 | 16 | 0 | 1.3% |
| `grep` | 435 | 3 | 2 | 0.7% |
| `edit` | 347 | 6 | 0 | 1.7% |
| `fetch` | 341 | 59 | 0 | 17.3% |
| `write` | 218 | 6 | 0 | 2.8% |
| `get_check_runs` | 118 | 3 | 0 | 2.5% |
| `get_pr` | 112 | 0 | 0 | 0% |
| `load_skill` | 95 | 0 | 0 | 0% |
| `commit_and_push` | 94 | 5 | 0 | 5.3% |
| `check_merge_readiness` | 91 | 0 | 0 | 0% |
| `get_issue` | 83 | 0 | 0 | 0% |
| `create_pr` | 76 | 3 | 0 | 3.9% |
| `glob` | 74 | 0 | 0 | 0% |
| `list` | 74 | 0 | 0 | 0% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `get_issue_comments` | 65 | 0 | 0 | 0% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_branch` | 61 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 1 | 0 | 2% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 1 | 0 | 3% |
| `update_pr` | 18 | 3 | 0 | 16.7% |
| `publish_draft` | 15 | 0 | 0 | 0% |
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
| `other` | 1,701 | 65% |
| `edit` | 553 | 21.1% |
| `search` | 175 | 6.7% |
| `open` | 115 | 4.4% |
| `verify` | 73 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 78 | 82.1% |
| `web-search` | 8 | 8.4% |
| `vector-design` | 3 | 3.2% |
| `pipeline-setup` | 2 | 2.1% |
| `environment` | 1 | 1.1% |
| `invariant-shape` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |
| `visual-design` | 1 | 1.1% |

## Last 30 days

168 sessions.

**Ran to an end without a report:** 35 of 159 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**217,974,079 tokens** over 175 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 174 of 175 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 9,504,367 | 11,126,683 | 217,974,079 |
| messages per session | 129 | 207 | 388 | 473 | 21,578 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 57 | 33.9% |
| `reviewer` | 56 | 33.3% |
| `atomaton` | 51 | 30.4% |
| `designer` | 4 | 2.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,164 | 125 | 72 | 4% |
| `read` | 1,406 | 19 | 0 | 1.4% |
| `grep` | 480 | 3 | 2 | 0.6% |
| `edit` | 406 | 6 | 0 | 1.5% |
| `fetch` | 390 | 59 | 0 | 15.1% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 124 | 3 | 0 | 2.4% |
| `get_pr` | 122 | 0 | 0 | 0% |
| `load_skill` | 107 | 0 | 0 | 0% |
| `commit_and_push` | 106 | 7 | 0 | 6.6% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `list` | 90 | 0 | 0 | 0% |
| `create_pr` | 81 | 3 | 0 | 3.7% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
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
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 15 | 0 | 0 | 0% |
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
| `other` | 2,104 | 66.5% |
| `edit` | 672 | 21.2% |
| `search` | 182 | 5.8% |
| `open` | 122 | 3.9% |
| `verify` | 84 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 89 | 83.2% |
| `web-search` | 8 | 7.5% |
| `pipeline-setup` | 3 | 2.8% |
| `vector-design` | 3 | 2.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

## Last year

168 sessions.

**Ran to an end without a report:** 35 of 159 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**217,974,079 tokens** over 175 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 174 of 175 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 9,504,367 | 11,126,683 | 217,974,079 |
| messages per session | 129 | 207 | 388 | 473 | 21,578 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 57 | 33.9% |
| `reviewer` | 56 | 33.3% |
| `atomaton` | 51 | 30.4% |
| `designer` | 4 | 2.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,164 | 125 | 72 | 4% |
| `read` | 1,406 | 19 | 0 | 1.4% |
| `grep` | 480 | 3 | 2 | 0.6% |
| `edit` | 406 | 6 | 0 | 1.5% |
| `fetch` | 390 | 59 | 0 | 15.1% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 124 | 3 | 0 | 2.4% |
| `get_pr` | 122 | 0 | 0 | 0% |
| `load_skill` | 107 | 0 | 0 | 0% |
| `commit_and_push` | 106 | 7 | 0 | 6.6% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `list` | 90 | 0 | 0 | 0% |
| `create_pr` | 81 | 3 | 0 | 3.7% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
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
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 15 | 0 | 0 | 0% |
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
| `other` | 2,104 | 66.5% |
| `edit` | 672 | 21.2% |
| `search` | 182 | 5.8% |
| `open` | 122 | 3.9% |
| `verify` | 84 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 89 | 83.2% |
| `web-search` | 8 | 7.5% |
| `pipeline-setup` | 3 | 2.8% |
| `vector-design` | 3 | 2.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

## All time

172 sessions.

**Ran to an end without a report:** 35 of 159 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 4 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**217,974,079 tokens** over 175 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 174 of 175 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 2,905,367 | 9,504,367 | 11,126,683 | 217,974,079 |
| messages per session | 129 | 207 | 388 | 473 | 21,589 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 60 | 34.9% |
| `reviewer` | 56 | 32.6% |
| `atomaton` | 51 | 29.7% |
| `designer` | 5 | 2.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,164 | 125 | 72 | 4% |
| `read` | 1,406 | 19 | 0 | 1.4% |
| `grep` | 480 | 3 | 2 | 0.6% |
| `edit` | 406 | 6 | 0 | 1.5% |
| `fetch` | 390 | 59 | 0 | 15.1% |
| `write` | 341 | 6 | 0 | 1.8% |
| `get_check_runs` | 124 | 3 | 0 | 2.4% |
| `get_pr` | 122 | 0 | 0 | 0% |
| `load_skill` | 107 | 0 | 0 | 0% |
| `commit_and_push` | 106 | 7 | 0 | 6.6% |
| `get_issue` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 95 | 0 | 0 | 0% |
| `list` | 90 | 0 | 0 | 0% |
| `create_pr` | 81 | 3 | 0 | 3.7% |
| `get_issue_comments` | 81 | 0 | 0 | 0% |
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
| `list_prs` | 16 | 0 | 0 | 0% |
| `publish_draft` | 15 | 0 | 0 | 0% |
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
| `other` | 2,104 | 66.5% |
| `edit` | 672 | 21.2% |
| `search` | 182 | 5.8% |
| `open` | 122 | 3.9% |
| `verify` | 84 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 89 | 83.2% |
| `web-search` | 8 | 7.5% |
| `pipeline-setup` | 3 | 2.8% |
| `vector-design` | 3 | 2.8% |
| `environment` | 1 | 0.9% |
| `invariant-shape` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |
| `visual-design` | 1 | 0.9% |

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
