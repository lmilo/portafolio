---
titulo: baluarte
resumen: "An AI security advisor for your own projects: it audits the code, the running app (local or verified staging) and Postgres in read-only mode. A Claude Code plugin (/auditar) on top of a Python CLI with version-pinned scanners. Each catalog control (137 in v0.1) ends as pass, fail, not applicable or not verified, always with a reason. Against a test app with 27 seeded flaws and 13 decoys, the verifier confirmed 25 of 27 and hit 0 decoys. Limits: the guard hook that blocks destructive commands can be bypassed, and the deterministic path (CLI and GitHub Action) does not verify: it leaves sin_triage results, which are leads, not findings."
orden: 8
estado: desarrollo
stack: [Python, Claude Code, SARIF, GitHub Actions]
enlaces:
  - etiqueta: View code
    url: https://github.com/lmilo/baluarte
    tipo: codigo
  - etiqueta: PyPI
    url: https://pypi.org/project/baluarte/
    tipo: vivo
  - etiqueta: GitHub Marketplace
    url: https://github.com/marketplace/actions/baluarte-security-scan
    tipo: vivo
---
