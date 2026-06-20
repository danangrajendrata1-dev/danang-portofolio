# Verification Checks

The following checks were run after generating the portfolio project:

```bash
npm install --ignore-scripts
npm audit --omit=dev
npm run lint
npm run build
```

Result:

```txt
npm install: PASS
npm audit --omit=dev: PASS, found 0 vulnerabilities
npm run lint: PASS
npm run build: PASS
```

Build output confirmed the following routes:

```txt
/
/projects/personal-ai-agent-workspace
/projects/erp-workflow-printing-operations
/projects/bk-smart-smk-counseling-system
/projects/web3-game-operations-reporting-tool
/projects/student-counseling-core-api
/robots.txt
/sitemap.xml
```
