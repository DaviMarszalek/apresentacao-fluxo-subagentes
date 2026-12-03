# Evidências de teste

Geradas pelo agente `qa` com o MCP do Playwright (skill `evidencias-playwright`).

```
evidencias/
├── roteiro.md          # passos de todas as partes
├── antes/              # main, gravado uma vez no começo: prints + video.webm
└── <parte>/
    ├── relatorio.md    # comparativo antes × depois + critérios de aceite
    └── depois/         # branch, gravado quando a parte é entregue: mesmos prints + video.webm
```

`_tmp/` é a pasta de saída padrão do MCP e não vai para o Git.
