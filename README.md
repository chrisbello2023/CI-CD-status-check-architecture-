# CI/CD troubleshooting sample

**Synthetic training fixture:** These files are illustrative, deliberately imperfect examples. They are not a copy of a live/private repository, actual GitHub settings, or real production logs. Verify all assumptions against the real repository before applying changes.

## Scenario
A pull request has passing lint and unit tests, but a required GitHub status check remains **Expected**. The sample workflow was renamed/restructured while the branch-rule snapshot still refers to an older check context. Event coverage, skipped jobs and concurrency are additional behaviours to investigate.

## Included files
- `github/workflows/ci.yml` — main validation workflow (intentionally imperfect)
- `github/workflows/tests.yml` — separate integration workflow
- `github/workflows/deploy.yml` — deployment-readiness placeholder only
- `package.json` — Node.js scripts used by the sample
- `src/healthcheck.js` and `tests/` — supporting smoke/integration fixtures
- `ci-failure-logs.txt` — fabricated diagnostic excerpts
- `branch-protection-config.json` — illustrative branch-rule snapshot

## Local commands
Requires Node.js 20+.
```bash
npm install
npm run lint
npm test
npm run test:integration
```

