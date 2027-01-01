# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2027-01-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 8 | 0% | 191 | 386 | 25 | 7.6 |
| Last 30 days | 2,342 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,342 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,342 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,279 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

8 sessions.

**Ran to an end without a report:** 1 of 8 sessions whose last run the core recorded as `completed` — 12.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**8,182,908 tokens** over 6 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**71.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,418,121 | 2,397,999 | 2,397,999 | 2,397,999 | 8,182,908 |
| messages per session | 60 | 91 | 91 | 91 | 471 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 4 | 50% |
| `reviewer` | 4 | 50% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 117 | 0 | 0 | 0% |
| `bash` | 39 | 2 | 0 | 5.1% |
| `grep` | 18 | 0 | 0 | 0% |
| `fetch` | 10 | 0 | 0 | 0% |
| `load_skill` | 8 | 0 | 0 | 0% |
| `commit_and_push` | 5 | 0 | 0 | 0% |
| `get_issue_comments` | 5 | 0 | 0 | 0% |
| `check_merge_readiness` | 4 | 0 | 0 | 0% |
| `search_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `edit` | 1 | 0 | 0 | 0% |
| `get_pr` | 1 | 0 | 0 | 0% |
| `get_pr_diff` | 1 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24 | 61.5% |
| `edit` | 5 | 12.8% |
| `open` | 5 | 12.8% |
| `search` | 3 | 7.7% |
| `verify` | 2 | 5.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 8 | 100% |

## Last 30 days

312 sessions.

**Ran to an end without a report:** 76 of 303 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**464,374,413 tokens** over 333 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 332 of 333 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 3,482,260 | 9,636,881 | 11,126,683 | 464,374,413 |
| messages per session | 110 | 218 | 388 | 620 | 36,592 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 115 | 36.9% |
| `engineer` | 107 | 34.3% |
| `atomaton` | 75 | 24% |
| `designer` | 12 | 3.8% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,206 | 239 | 138 | 3.9% |
| `read` | 3,116 | 41 | 0 | 1.3% |
| `grep` | 1,054 | 15 | 2 | 1.4% |
| `edit` | 780 | 12 | 0 | 1.5% |
| `fetch` | 561 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 217 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 207 | 0 | 0 | 0% |
| `get_pr` | 203 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 143 | 0 | 0 | 0% |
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
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `delegate` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,984 | 64.2% |
| `edit` | 1,090 | 17.6% |
| `search` | 683 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 151 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 146 | 85.4% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.5% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

312 sessions.

**Ran to an end without a report:** 76 of 303 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**464,374,413 tokens** over 333 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 332 of 333 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 3,482,260 | 9,636,881 | 11,126,683 | 464,374,413 |
| messages per session | 110 | 218 | 388 | 620 | 36,592 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 115 | 36.9% |
| `engineer` | 107 | 34.3% |
| `atomaton` | 75 | 24% |
| `designer` | 12 | 3.8% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,206 | 239 | 138 | 3.9% |
| `read` | 3,116 | 41 | 0 | 1.3% |
| `grep` | 1,054 | 15 | 2 | 1.4% |
| `edit` | 780 | 12 | 0 | 1.5% |
| `fetch` | 561 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 217 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 207 | 0 | 0 | 0% |
| `get_pr` | 203 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 143 | 0 | 0 | 0% |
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
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `delegate` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,984 | 64.2% |
| `edit` | 1,090 | 17.6% |
| `search` | 683 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 151 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 146 | 85.4% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.5% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

338 sessions.

**Ran to an end without a report:** 76 of 303 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 26 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**464,374,413 tokens** over 333 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 332 of 333 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 770,406 | 3,482,260 | 9,636,881 | 11,126,683 | 464,374,413 |
| messages per session | 93 | 213 | 388 | 620 | 36,723 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 129 | 38.2% |
| `engineer` | 118 | 34.9% |
| `atomaton` | 75 | 22.2% |
| `designer` | 13 | 3.8% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,206 | 239 | 138 | 3.9% |
| `read` | 3,116 | 41 | 0 | 1.3% |
| `grep` | 1,054 | 15 | 2 | 1.4% |
| `edit` | 780 | 12 | 0 | 1.5% |
| `fetch` | 561 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `commit_and_push` | 217 | 14 | 0 | 6.5% |
| `check_merge_readiness` | 207 | 0 | 0 | 0% |
| `get_pr` | 203 | 0 | 0 | 0% |
| `list` | 194 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 169 | 0 | 0 | 0% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `glob` | 157 | 1 | 0 | 0.6% |
| `get_issue_comments` | 143 | 0 | 0 | 0% |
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
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 6 | 0 | 40% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `delegate` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `hand_off_after_ci` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,984 | 64.2% |
| `edit` | 1,090 | 17.6% |
| `search` | 683 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 151 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 146 | 85.4% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.5% |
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
| `atomaton-search-mcp/search_issues` | 2 | 33 | 16.5 | `api repos/:repo/issues/comments` 18, `api repos/:repo/issues` 9, `api rate_limit` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2 |
| `atomaton-github-mcp/commit_and_push` | 3 | 29 | 9.7 | `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/files` 3, `pr list` 3, `run list` 3, `workflow run` 3, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/check_merge_readiness` | 3 | 24 | 8.0 | `api repos/:repo/actions/runs` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 3, `api repos/:repo/issues/:n/comments` 3, `api repos/:repo/pulls/:n/files` 3, `api repos/:repo/rules/branches/main` 3, `pr view` 3, `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/check-runs` 1, `api repos/:repo/commits/51dcb0b77527ddc52c3b7cef9196d290ca581002/check-runs` 1, `api repos/:repo/commits/fad9abd0ff7ecb6b258293db27e157ba56418d5a/check-runs` 1, `api repos/:repo/compare/main...266aaaab3882e1542250880af687a2120d1811da` 1, `api repos/:repo/compare/main...51dcb0b77527ddc52c3b7cef9196d290ca581002` 1, `api repos/:repo/compare/main...fad9abd0ff7ecb6b258293db27e157ba56418d5a` 1 |
| `atomaton-github-mcp/update_pr` | 2 | 16 | 8.0 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 4, `api repos/:repo/collaborators` 2, `pr edit` 2, `pr view` 2 |
| `atomaton-github-mcp/get_issue_comments` | 4 | 12 | 3.0 | `api graphql` 8, `issue view` 4 |
| `atomaton-github-mcp/get_pr_diff` | 4 | 4 | 1.0 | `api repos/:repo/pulls/:n` 4 |
| `atomaton-github-mcp/get_pr` | 3 | 3 | 1.0 | `pr view` 3 |
| `atomaton-github-mcp/get_pr_reviews` | 2 | 2 | 1.0 | `pr view` 2 |
| `atomaton-files-mcp/read` | 286 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 41 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 34 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 29 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 24 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 10 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 150 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Validate PR | `release download` | 18 |
| Atomaton Validate PR | `pr view` | 15 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 8 |
| Atomaton Validate PR | `api graphql` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `issue list` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e30556c75beb3ee51f875ebea8606930ef78f9ca/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...b51bf666f1a38694b6ff286fa7ded23ae08e601b` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...e30556c75beb3ee51f875ebea8606930ef78f9ca` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e30556c75beb3ee51f875ebea8606930ef78f9ca/statuses` | 1 |
| **Atomaton Patrol** | (all) | 53 |
| Atomaton Patrol | `api graphql` | 14 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |

Total: 203 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2027-01-01 07:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 08:00 | 3 | 56 | 0 | Atomaton Patrol: 54, Atomaton New Release: 2 |
| 2027-01-01 09:00 | 3 | 54 | 0 | Atomaton Patrol: 52, Atomaton New Release: 2 |
| 2027-01-01 10:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 11:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-01 12:00 | 7 | 184 | 32 | Atomaton Patrol: 34, Atomaton Validate PR: 150 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2027-01-01 07:00 | 4984 / 5000 | 4989 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 08:00 | 4987 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 09:00 | 4985 / 5000 | 4995 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 10:00 | 4986 / 5000 | 4993 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 11:00 | 4988 / 5000 | 4991 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 12:00 | 4993 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **53107439704#1** |  |  | 19 | 0 | 5 | 2 |
| 53107439704 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53107439704 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53107439704 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53107439704 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53107439704 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53107439704 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53107439704 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53107439704 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53107439704 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53107439704 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53110722617#1** |  |  | 33 | 0 | 4 | 5 |
| 53110722617 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53110722617 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53110722617 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53110722617 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53110722617 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53110722617 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53110722617 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53110722617 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53110722617 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53110722617 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53110722617 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53110888729#1** |  |  | 2 | 0 |  |  |
| 53110888729 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53110888729 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53113662705#1** |  |  | 21 | 0 | 5 | 1 |
| 53113662705 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53113662705 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53113662705 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53113662705 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53113662705 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53113662705 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 53113662705 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53113662705 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53113662705 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53113662705 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53116875444#1** |  |  | 32 | 0 | -13 | 3 |
| 53116875444 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53116875444 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53116875444 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53116875444 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53116875444 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53116875444 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53116875444 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53116875444 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53116875444 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53116875444 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53117025524#1** |  |  | 2 | 0 |  |  |
| 53117025524 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53117025524 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53119841483#1** |  |  | 20 | 0 | 7 | 2 |
| 53119841483 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53119841483 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53119841483 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53119841483 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53119841483 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53119841483 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53119841483 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53119841483 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53119841483 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53119841483 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53123137444#1** |  |  | 34 | 0 | 4 | 7 |
| 53123137444 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53123137444 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53123137444 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53123137444 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53123137444 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53123137444 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53123137444 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53123137444 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53123137444 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53123137444 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53123137444 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53123189823#1** |  |  | 2 | 0 |  |  |
| 53123189823 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53123189823 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53126160015#1** |  |  | 19 | 0 | 6 | 0 |
| 53126160015 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53126160015 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53126160015 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53126160015 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53126160015 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53126160015 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53126160015 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53126160015 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53126160015 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53126160015 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53129366011#1** |  |  | 34 | 0 | 6 | -7 |
| 53129366011 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53129366011 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53129366011 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53129366011 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53129366011 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53129366011 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53129366011 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53129366011 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53129366011 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53129366011 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53129366011 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53129476159#1** |  |  | 2 | 0 |  |  |
| 53129476159 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53129476159 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53132517206#1** |  |  | 19 | 0 | 3 | 0 |
| 53132517206 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53132517206 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53132517206 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53132517206 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53132517206 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53132517206 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53132517206 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53132517206 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53132517206 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53132517206 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53135961501#1** |  |  | 34 | 0 | 6 | 4 |
| 53135961501 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53135961501 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53135961501 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53135961501 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53135961501 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53135961501 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53135961501 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53135961501 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53135961501 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53135961501 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53135961501 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53136179767#1** |  |  | 15 | 1 |  |  |
| 53136179767 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `api repos/:repo/commits/e30556c75beb3ee51f875ebea8606930ef78f9ca/check-runs` | 2 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...e30556c75beb3ee51f875ebea8606930ef78f9ca` | 1 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53136179767 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53136436162#1** |  |  | 29 | 8 |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/commits/e30556c75beb3ee51f875ebea8606930ef78f9ca/check-runs` | 2 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/commits/e30556c75beb3ee51f875ebea8606930ef78f9ca/statuses` | 1 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...e30556c75beb3ee51f875ebea8606930ef78f9ca` | 1 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53136436162 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53136849032#1** |  |  | 15 | 1 |  |  |
| 53136849032 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/check-runs` | 2 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...b51bf666f1a38694b6ff286fa7ded23ae08e601b` | 1 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53136849032 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53136926631#1** |  |  | 14 | 1 |  |  |
| 53136926631 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/check-runs` | 2 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...b51bf666f1a38694b6ff286fa7ded23ae08e601b` | 1 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53136926631 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **53137048094#1** |  |  | 46 | 13 |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/check-runs` | 3 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/statuses` | 1 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...b51bf666f1a38694b6ff286fa7ded23ae08e601b` | 1 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53137048094 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53137137449#1** |  |  | 31 | 8 |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/check-runs` | 2 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/statuses` | 1 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/compare/6767f9054302788f6c3f3795786e056fcfd845aa...b51bf666f1a38694b6ff286fa7ded23ae08e601b` | 1 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53137137449 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
