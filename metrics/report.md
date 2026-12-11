# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 859 | 4.9% | 72 | 2,070 | 4 | 17.8 |
| Last 30 days | 859 | 4.9% | 72 | 2,070 | 4 | 17.8 |
| Last year | 859 | 4.9% | 72 | 2,070 | 4 | 17.8 |
| All time | 859 | 4.9% | 72 | 2,070 | 4 | 17.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 817 |
| `failed` | 24 |
| `context_limit` | 18 |

## Last 7 days

130 sessions.

**Ran to an end without a report:** 26 of 121 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**162,098,837 tokens** over 137 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,620,953 | 8,073,808 | 8,728,226 | 162,098,837 |
| messages per session | 118 | 183 | 277 | 473 | 15,184 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 47 | 36.2% |
| `reviewer` | 46 | 35.4% |
| `atomaton` | 34 | 26.2% |
| `designer` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,721 | 111 | 57 | 4.1% |
| `read` | 1,263 | 17 | 0 | 1.3% |
| `grep` | 405 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 325 | 46 | 0 | 14.2% |
| `edit` | 299 | 2 | 0 | 0.7% |
| `get_pr` | 108 | 0 | 0 | 0% |
| `get_check_runs` | 101 | 2 | 0 | 2% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `commit_and_push` | 89 | 7 | 0 | 7.9% |
| `load_skill` | 89 | 0 | 0 | 0% |
| `list` | 83 | 0 | 0 | 0% |
| `check_merge_readiness` | 79 | 0 | 0 | 0% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `create_pr` | 69 | 2 | 0 | 2.9% |
| `get_pr_reviews` | 68 | 0 | 0 | 0% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `get_branch` | 59 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 3 | 0 | 20% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,862 | 68.4% |
| `edit` | 622 | 22.9% |
| `search` | 111 | 4.1% |
| `open` | 76 | 2.8% |
| `verify` | 50 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 75 | 84.3% |
| `web-search` | 7 | 7.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

130 sessions.

**Ran to an end without a report:** 26 of 121 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**162,098,837 tokens** over 137 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,620,953 | 8,073,808 | 8,728,226 | 162,098,837 |
| messages per session | 118 | 183 | 277 | 473 | 15,184 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 47 | 36.2% |
| `reviewer` | 46 | 35.4% |
| `atomaton` | 34 | 26.2% |
| `designer` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,721 | 111 | 57 | 4.1% |
| `read` | 1,263 | 17 | 0 | 1.3% |
| `grep` | 405 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 325 | 46 | 0 | 14.2% |
| `edit` | 299 | 2 | 0 | 0.7% |
| `get_pr` | 108 | 0 | 0 | 0% |
| `get_check_runs` | 101 | 2 | 0 | 2% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `commit_and_push` | 89 | 7 | 0 | 7.9% |
| `load_skill` | 89 | 0 | 0 | 0% |
| `list` | 83 | 0 | 0 | 0% |
| `check_merge_readiness` | 79 | 0 | 0 | 0% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `create_pr` | 69 | 2 | 0 | 2.9% |
| `get_pr_reviews` | 68 | 0 | 0 | 0% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `get_branch` | 59 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 3 | 0 | 20% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,862 | 68.4% |
| `edit` | 622 | 22.9% |
| `search` | 111 | 4.1% |
| `open` | 76 | 2.8% |
| `verify` | 50 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 75 | 84.3% |
| `web-search` | 7 | 7.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last year

130 sessions.

**Ran to an end without a report:** 26 of 121 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**162,098,837 tokens** over 137 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,620,953 | 8,073,808 | 8,728,226 | 162,098,837 |
| messages per session | 118 | 183 | 277 | 473 | 15,184 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 47 | 36.2% |
| `reviewer` | 46 | 35.4% |
| `atomaton` | 34 | 26.2% |
| `designer` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,721 | 111 | 57 | 4.1% |
| `read` | 1,263 | 17 | 0 | 1.3% |
| `grep` | 405 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 325 | 46 | 0 | 14.2% |
| `edit` | 299 | 2 | 0 | 0.7% |
| `get_pr` | 108 | 0 | 0 | 0% |
| `get_check_runs` | 101 | 2 | 0 | 2% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `commit_and_push` | 89 | 7 | 0 | 7.9% |
| `load_skill` | 89 | 0 | 0 | 0% |
| `list` | 83 | 0 | 0 | 0% |
| `check_merge_readiness` | 79 | 0 | 0 | 0% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `create_pr` | 69 | 2 | 0 | 2.9% |
| `get_pr_reviews` | 68 | 0 | 0 | 0% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `get_branch` | 59 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 3 | 0 | 20% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,862 | 68.4% |
| `edit` | 622 | 22.9% |
| `search` | 111 | 4.1% |
| `open` | 76 | 2.8% |
| `verify` | 50 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 75 | 84.3% |
| `web-search` | 7 | 7.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## All time

133 sessions.

**Ran to an end without a report:** 26 of 121 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**162,098,837 tokens** over 137 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 760,040 | 2,620,953 | 8,073,808 | 8,728,226 | 162,098,837 |
| messages per session | 114 | 182 | 277 | 473 | 15,193 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 50 | 37.6% |
| `reviewer` | 46 | 34.6% |
| `atomaton` | 34 | 25.6% |
| `designer` | 3 | 2.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,721 | 111 | 57 | 4.1% |
| `read` | 1,263 | 17 | 0 | 1.3% |
| `grep` | 405 | 2 | 2 | 0.5% |
| `write` | 333 | 6 | 0 | 1.8% |
| `fetch` | 325 | 46 | 0 | 14.2% |
| `edit` | 299 | 2 | 0 | 0.7% |
| `get_pr` | 108 | 0 | 0 | 0% |
| `get_check_runs` | 101 | 2 | 0 | 2% |
| `get_issue` | 96 | 0 | 0 | 0% |
| `commit_and_push` | 89 | 7 | 0 | 7.9% |
| `load_skill` | 89 | 0 | 0 | 0% |
| `list` | 83 | 0 | 0 | 0% |
| `check_merge_readiness` | 79 | 0 | 0 | 0% |
| `get_issue_comments` | 75 | 0 | 0 | 0% |
| `glob` | 71 | 0 | 0 | 0% |
| `create_pr` | 69 | 2 | 0 | 2.9% |
| `get_pr_reviews` | 68 | 0 | 0 | 0% |
| `get_pr_diff` | 63 | 0 | 0 | 0% |
| `get_branch` | 59 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `merge_pr` | 52 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `request_close_issue` | 33 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `update_pr` | 15 | 3 | 0 | 20% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `search_issues` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 3 | 0 | 37.5% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `merge_base_into_branch` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,862 | 68.4% |
| `edit` | 622 | 22.9% |
| `search` | 111 | 4.1% |
| `open` | 76 | 2.8% |
| `verify` | 50 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 75 | 84.3% |
| `web-search` | 7 | 7.9% |
| `vector-design` | 3 | 3.4% |
| `pipeline-setup` | 2 | 2.2% |
| `environment` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Servers never called:

- `svg_render`

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `invariant-shape`
- `on-demand-audit`
- `visual-design`
