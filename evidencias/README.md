# Evidências de teste

Geradas pelo agente `qa` com o MCP do Playwright (skill `evidencias-playwright`).

```
evidencias/
└── <parte>/
    ├── roteiro.md      # passos executados
    ├── relatorio.md    # comparativo antes × depois + critérios de aceite
    ├── antes/          # versão da main: prints NN-passo.png + video.webm
    └── depois/         # versão da branch: mesmos prints + video.webm
```

`_tmp/` é a pasta de saída padrão do MCP e não vai para o Git.
