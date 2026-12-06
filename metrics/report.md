# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 183 | 14.2% | 97 | 2,070 | 8 | 13.3 |
| Last 30 days | 183 | 14.2% | 97 | 2,070 | 8 | 13.3 |
| Last year | 183 | 14.2% | 97 | 2,070 | 8 | 13.3 |
| All time | 183 | 14.2% | 97 | 2,070 | 8 | 13.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 157 |
| `context_limit` | 18 |
| `failed` | 8 |

## Last 7 days

73 sessions.

**Ran to an end without a report:** 12 of 64 sessions whose last run the core recorded as `completed` — 18.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**69,593,979 tokens** over 55 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 2,620,953 | 8,728,226 | 8,728,226 | 69,593,979 |
| messages per session | 113 | 163 | 261 | 261 | 7,758 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 34 | 46.6% |
| `reviewer` | 25 | 34.2% |
| `atomaton` | 14 | 19.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,641 | 71 | 30 | 4.3% |
| `read` | 752 | 11 | 0 | 1.5% |
| `write` | 264 | 1 | 0 | 0.4% |
| `grep` | 206 | 0 | 2 | 0% |
| `edit` | 168 | 0 | 0 | 0% |
| `fetch` | 109 | 5 | 0 | 4.6% |
| `get_check_runs` | 68 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 58 | 0 | 0 | 0% |
| `list` | 55 | 0 | 0 | 0% |
| `load_skill` | 51 | 0 | 0 | 0% |
| `get_pr_diff` | 49 | 0 | 0 | 0% |
| `commit_and_push` | 47 | 4 | 0 | 8.5% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `get_branch` | 41 | 0 | 0 | 0% |
| `check_merge_readiness` | 40 | 0 | 0 | 0% |
| `glob` | 40 | 0 | 0 | 0% |
| `get_pr_reviews` | 35 | 0 | 0 | 0% |
| `create_pr` | 31 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,125 | 68.6% |
| `edit` | 443 | 27% |
| `verify` | 34 | 2.1% |
| `open` | 20 | 1.2% |
| `search` | 19 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 49 | 96.1% |
| `pipeline-setup` | 2 | 3.9% |

## Last 30 days

73 sessions.

**Ran to an end without a report:** 12 of 64 sessions whose last run the core recorded as `completed` — 18.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**69,593,979 tokens** over 55 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 2,620,953 | 8,728,226 | 8,728,226 | 69,593,979 |
| messages per session | 113 | 163 | 261 | 261 | 7,758 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 34 | 46.6% |
| `reviewer` | 25 | 34.2% |
| `atomaton` | 14 | 19.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,641 | 71 | 30 | 4.3% |
| `read` | 752 | 11 | 0 | 1.5% |
| `write` | 264 | 1 | 0 | 0.4% |
| `grep` | 206 | 0 | 2 | 0% |
| `edit` | 168 | 0 | 0 | 0% |
| `fetch` | 109 | 5 | 0 | 4.6% |
| `get_check_runs` | 68 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 58 | 0 | 0 | 0% |
| `list` | 55 | 0 | 0 | 0% |
| `load_skill` | 51 | 0 | 0 | 0% |
| `get_pr_diff` | 49 | 0 | 0 | 0% |
| `commit_and_push` | 47 | 4 | 0 | 8.5% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `get_branch` | 41 | 0 | 0 | 0% |
| `check_merge_readiness` | 40 | 0 | 0 | 0% |
| `glob` | 40 | 0 | 0 | 0% |
| `get_pr_reviews` | 35 | 0 | 0 | 0% |
| `create_pr` | 31 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,125 | 68.6% |
| `edit` | 443 | 27% |
| `verify` | 34 | 2.1% |
| `open` | 20 | 1.2% |
| `search` | 19 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 49 | 96.1% |
| `pipeline-setup` | 2 | 3.9% |

## Last year

73 sessions.

**Ran to an end without a report:** 12 of 64 sessions whose last run the core recorded as `completed` — 18.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**69,593,979 tokens** over 55 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 2,620,953 | 8,728,226 | 8,728,226 | 69,593,979 |
| messages per session | 113 | 163 | 261 | 261 | 7,758 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 34 | 46.6% |
| `reviewer` | 25 | 34.2% |
| `atomaton` | 14 | 19.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,641 | 71 | 30 | 4.3% |
| `read` | 752 | 11 | 0 | 1.5% |
| `write` | 264 | 1 | 0 | 0.4% |
| `grep` | 206 | 0 | 2 | 0% |
| `edit` | 168 | 0 | 0 | 0% |
| `fetch` | 109 | 5 | 0 | 4.6% |
| `get_check_runs` | 68 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 58 | 0 | 0 | 0% |
| `list` | 55 | 0 | 0 | 0% |
| `load_skill` | 51 | 0 | 0 | 0% |
| `get_pr_diff` | 49 | 0 | 0 | 0% |
| `commit_and_push` | 47 | 4 | 0 | 8.5% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `get_branch` | 41 | 0 | 0 | 0% |
| `check_merge_readiness` | 40 | 0 | 0 | 0% |
| `glob` | 40 | 0 | 0 | 0% |
| `get_pr_reviews` | 35 | 0 | 0 | 0% |
| `create_pr` | 31 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,125 | 68.6% |
| `edit` | 443 | 27% |
| `verify` | 34 | 2.1% |
| `open` | 20 | 1.2% |
| `search` | 19 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 49 | 96.1% |
| `pipeline-setup` | 2 | 3.9% |

## All time

76 sessions.

**Ran to an end without a report:** 12 of 64 sessions whose last run the core recorded as `completed` — 18.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 3 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**69,593,979 tokens** over 55 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,935 | 2,620,953 | 8,728,226 | 8,728,226 | 69,593,979 |
| messages per session | 113 | 163 | 261 | 261 | 7,767 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 37 | 48.7% |
| `reviewer` | 25 | 32.9% |
| `atomaton` | 14 | 18.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 1,641 | 71 | 30 | 4.3% |
| `read` | 752 | 11 | 0 | 1.5% |
| `write` | 264 | 1 | 0 | 0.4% |
| `grep` | 206 | 0 | 2 | 0% |
| `edit` | 168 | 0 | 0 | 0% |
| `fetch` | 109 | 5 | 0 | 4.6% |
| `get_check_runs` | 68 | 2 | 0 | 2.9% |
| `get_issue` | 63 | 0 | 0 | 0% |
| `get_pr` | 58 | 0 | 0 | 0% |
| `list` | 55 | 0 | 0 | 0% |
| `load_skill` | 51 | 0 | 0 | 0% |
| `get_pr_diff` | 49 | 0 | 0 | 0% |
| `commit_and_push` | 47 | 4 | 0 | 8.5% |
| `get_issue_comments` | 44 | 0 | 0 | 0% |
| `get_branch` | 41 | 0 | 0 | 0% |
| `check_merge_readiness` | 40 | 0 | 0 | 0% |
| `glob` | 40 | 0 | 0 | 0% |
| `get_pr_reviews` | 35 | 0 | 0 | 0% |
| `create_pr` | 31 | 0 | 0 | 0% |
| `merge_pr` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 28 | 0 | 0 | 0% |
| `request_close_issue` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `update_pr` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly` | 5 | 0 | 0 | 0% |
| `search_issues` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 2 | 0 | 40% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `create_root_issue` | 3 | 0 | 0 | 0% |
| `sync_branch` | 3 | 2 | 0 | 66.7% |
| `delegate` | 2 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `merge_base_into_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,125 | 68.6% |
| `edit` | 443 | 27% |
| `verify` | 34 | 2.1% |
| `open` | 20 | 1.2% |
| `search` | 19 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 49 | 96.1% |
| `pipeline-setup` | 2 | 3.9% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `invariant-shape`
- `on-demand-audit`
- `secrets-in-a-check`
- `web-search`
