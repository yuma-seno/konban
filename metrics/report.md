# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,775 | 2% | 69 | 1,848 | 3 | 18.1 |
| Last 30 days | 2,087 | 3% | 71 | 2,070 | 3 | 18.3 |
| Last year | 2,087 | 3% | 71 | 2,070 | 3 | 18.3 |
| All time | 2,087 | 3% | 71 | 2,070 | 3 | 18.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,024 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

173 sessions.

**Ran to an end without a report:** 39 of 168 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**316,307,639 tokens** over 197 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 196 of 197 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 901,256 | 3,739,363 | 10,526,878 | 11,126,683 | 316,307,639 |
| messages per session | 130 | 219 | 388 | 473 | 22,909 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 63 | 36.4% |
| `engineer` | 54 | 31.2% |
| `atomaton` | 50 | 28.9% |
| `designer` | 6 | 3.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,147 | 107 | 66 | 3.4% |
| `read` | 1,794 | 21 | 0 | 1.2% |
| `grep` | 597 | 5 | 2 | 0.8% |
| `edit` | 408 | 7 | 0 | 1.7% |
| `fetch` | 397 | 62 | 0 | 15.6% |
| `write` | 238 | 7 | 0 | 2.9% |
| `get_check_runs` | 157 | 3 | 0 | 1.9% |
| `check_merge_readiness` | 131 | 0 | 0 | 0% |
| `get_pr` | 131 | 0 | 0 | 0% |
| `commit_and_push` | 129 | 7 | 0 | 5.4% |
| `load_skill` | 105 | 0 | 0 | 0% |
| `list` | 97 | 0 | 0 | 0% |
| `get_issue` | 95 | 0 | 0 | 0% |
| `glob` | 91 | 0 | 0 | 0% |
| `create_pr` | 87 | 4 | 0 | 4.6% |
| `get_pr_diff` | 81 | 0 | 0 | 0% |
| `get_issue_comments` | 80 | 0 | 0 | 0% |
| `get_pr_reviews` | 79 | 0 | 0 | 0% |
| `get_branch` | 68 | 0 | 0 | 0% |
| `merge_pr` | 61 | 0 | 0 | 0% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 56 | 2 | 0 | 3.6% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `request_close_issue` | 38 | 1 | 0 | 2.6% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 4 | 0 | 40% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |
| `sync_branch` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,164 | 68.8% |
| `edit` | 591 | 18.8% |
| `search` | 192 | 6.1% |
| `open` | 124 | 3.9% |
| `verify` | 76 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 86 | 81.9% |
| `web-search` | 8 | 7.6% |
| `vector-design` | 3 | 2.9% |
| `invariant-shape` | 2 | 1.9% |
| `pipeline-setup` | 2 | 1.9% |
| `visual-design` | 2 | 1.9% |
| `environment` | 1 | 1% |
| `secrets-in-a-check` | 1 | 1% |

## Last 30 days

196 sessions.

**Ran to an end without a report:** 41 of 187 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**349,528,044 tokens** over 217 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 216 of 217 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,739,363 | 10,453,945 | 11,126,683 | 349,528,044 |
| messages per session | 129 | 219 | 388 | 473 | 25,738 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 69 | 35.2% |
| `reviewer` | 67 | 34.2% |
| `atomaton` | 54 | 27.6% |
| `designer` | 6 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,976 | 158 | 77 | 4% |
| `read` | 1,953 | 24 | 0 | 1.2% |
| `grep` | 642 | 5 | 2 | 0.8% |
| `edit` | 467 | 7 | 0 | 1.5% |
| `fetch` | 446 | 62 | 0 | 13.9% |
| `write` | 409 | 7 | 0 | 1.7% |
| `get_check_runs` | 163 | 3 | 0 | 1.8% |
| `commit_and_push` | 147 | 9 | 0 | 6.1% |
| `get_pr` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 135 | 0 | 0 | 0% |
| `load_skill` | 123 | 0 | 0 | 0% |
| `get_issue` | 113 | 0 | 0 | 0% |
| `list` | 113 | 0 | 0 | 0% |
| `glob` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 96 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 83 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 56 | 2 | 0 | 3.6% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,699 | 67.9% |
| `edit` | 860 | 21.6% |
| `search` | 199 | 5% |
| `open` | 131 | 3.3% |
| `verify` | 87 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 103 | 83.7% |
| `web-search` | 8 | 6.5% |
| `pipeline-setup` | 3 | 2.4% |
| `vector-design` | 3 | 2.4% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last year

196 sessions.

**Ran to an end without a report:** 41 of 187 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**349,528,044 tokens** over 217 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 216 of 217 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,739,363 | 10,453,945 | 11,126,683 | 349,528,044 |
| messages per session | 129 | 219 | 388 | 473 | 25,738 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 69 | 35.2% |
| `reviewer` | 67 | 34.2% |
| `atomaton` | 54 | 27.6% |
| `designer` | 6 | 3.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,976 | 158 | 77 | 4% |
| `read` | 1,953 | 24 | 0 | 1.2% |
| `grep` | 642 | 5 | 2 | 0.8% |
| `edit` | 467 | 7 | 0 | 1.5% |
| `fetch` | 446 | 62 | 0 | 13.9% |
| `write` | 409 | 7 | 0 | 1.7% |
| `get_check_runs` | 163 | 3 | 0 | 1.8% |
| `commit_and_push` | 147 | 9 | 0 | 6.1% |
| `get_pr` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 135 | 0 | 0 | 0% |
| `load_skill` | 123 | 0 | 0 | 0% |
| `get_issue` | 113 | 0 | 0 | 0% |
| `list` | 113 | 0 | 0 | 0% |
| `glob` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 96 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 83 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 56 | 2 | 0 | 3.6% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,699 | 67.9% |
| `edit` | 860 | 21.6% |
| `search` | 199 | 5% |
| `open` | 131 | 3.3% |
| `verify` | 87 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 103 | 83.7% |
| `web-search` | 8 | 6.5% |
| `pipeline-setup` | 3 | 2.4% |
| `vector-design` | 3 | 2.4% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## All time

205 sessions.

**Ran to an end without a report:** 41 of 187 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 9 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**349,528,044 tokens** over 217 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 216 of 217 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 880,701 | 3,739,363 | 10,453,945 | 11,126,683 | 349,528,044 |
| messages per session | 126 | 218 | 352 | 473 | 25,790 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 77 | 37.6% |
| `reviewer` | 67 | 32.7% |
| `atomaton` | 54 | 26.3% |
| `designer` | 7 | 3.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,976 | 158 | 77 | 4% |
| `read` | 1,953 | 24 | 0 | 1.2% |
| `grep` | 642 | 5 | 2 | 0.8% |
| `edit` | 467 | 7 | 0 | 1.5% |
| `fetch` | 446 | 62 | 0 | 13.9% |
| `write` | 409 | 7 | 0 | 1.7% |
| `get_check_runs` | 163 | 3 | 0 | 1.8% |
| `commit_and_push` | 147 | 9 | 0 | 6.1% |
| `get_pr` | 141 | 0 | 0 | 0% |
| `check_merge_readiness` | 135 | 0 | 0 | 0% |
| `load_skill` | 123 | 0 | 0 | 0% |
| `get_issue` | 113 | 0 | 0 | 0% |
| `list` | 113 | 0 | 0 | 0% |
| `glob` | 98 | 0 | 0 | 0% |
| `get_issue_comments` | 96 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `get_pr_diff` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 83 | 0 | 0 | 0% |
| `get_branch` | 78 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 56 | 2 | 0 | 3.6% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `publish_draft` | 36 | 0 | 0 | 0% |
| `search_issues` | 20 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `merge_base_into_branch` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `render` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,699 | 67.9% |
| `edit` | 860 | 21.6% |
| `search` | 199 | 5% |
| `open` | 131 | 3.3% |
| `verify` | 87 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 103 | 83.7% |
| `web-search` | 8 | 6.5% |
| `pipeline-setup` | 3 | 2.4% |
| `vector-design` | 3 | 2.4% |
| `invariant-shape` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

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
