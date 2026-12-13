---
titulo: baluarte
resumen: "Asesor de seguridad con IA para proyectos propios: audita código, la app en ejecución (local o staging verificado) y Postgres en solo lectura. Plugin de Claude Code (/auditar) sobre una CLI en Python con escáneres fijados por versión. Cada control del catálogo (137 en v0.1) termina en cumple, falla, no aplica o no verificado, siempre con razón. Contra una app de prueba con 27 fallos sembrados y 13 señuelos, el verificador confirmó 25 de 27 y 0 señuelos. Límites: el hook que frena comandos destructivos se puede evadir, y la ruta determinista (CLI y GitHub Action) no verifica: deja resultados sin_triage, que son pistas, no hallazgos."
orden: 8
estado: desarrollo
stack: [Python, Claude Code, SARIF, GitHub Actions]
enlaces:
  - etiqueta: Ver código
    url: https://github.com/lmilo/baluarte
    tipo: codigo
  - etiqueta: PyPI
    url: https://pypi.org/project/baluarte/
    tipo: vivo
  - etiqueta: GitHub Marketplace
    url: https://github.com/marketplace/actions/baluarte-security-scan
    tipo: vivo
---
