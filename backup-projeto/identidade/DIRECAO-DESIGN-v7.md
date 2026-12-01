# Big Bar e Prosa — direção v7 (referências reais fora de bar, sem cara de IA)

## O que o dono disse (12/11/2026 18h10)
Rejeitou Geladeira, Brasa e Quintal (versao-h) por "cara de IA". Pediu: procurar referências em sites REAIS de outros ramos (não precisa ser bar).
Continua mantendo: Letreiro pintado, Azulejo e balcão, Mesa de lata (página de escolha).

## Diagnóstico: o que deu cara de IA nas últimas
- Tema-fantasia de objeto (geladeira, churrasqueira, varal): o site "fantasiado" de uma coisa, com props desenhados em CSS. Isso é o que IA faz quando pedem "criativo".
- Fotos: as fotos que temos são recortes de artes do cardápio que já são geradas por IA. Muita foto grande = cara de IA. Usar pouca, pequena, ou nenhuma.
- Efeitos decorativos (brasa, faísca, lâmpada balançando, vidro embaçado).
- Texto bonitinho demais. Escrever seco, como recado do dono.

## Regra geral v7
- O site é um site, não uma fantasia. A personalidade vem de TIPOGRAFIA, GRID e TEXTO, como nos sites de referência.
- Nada desenhado em CSS imitando objeto (sem lâmpadas, sem madeira, sem azulejo, sem papel rasgado).
- Movimento: quase nenhum. No máximo hover de link e uma transição curta. Nada contínuo.
- Fotos: no máximo 3 pequenas, ou nenhuma. Se usar, recorte seco, sem moldura.
- Continua tudo do v2 (proibidos, dados reais, sem delivery, placeholders entre colchetes) e os dados de v4 (horário, bebidas com preço).

## Referências reais pesquisadas
- Dhamaka (dhamaka.nyc, restaurante NY): página única; cardápio em TEXTO corrido na própria página (preço, nome, linha de ingredientes); no rodapé endereço, horário em rótulos em negrito, e frase seca "No Phone. Email & Sevenrooms Only."
- Ma'ono (maonoseattle.com, frango frito Seattle): cabeçalho amarelo forte, faixa tipográfica empilhada "CRISPY ❉ JUICY ❉ ALOHA" como bordão.
- Mike Lamont (mike.computer) e Are.na, Dublab: página branca com texto preto, índice numerado que parece documento impresso, links azuis/sublinhados, zero decoração; a estrutura do conteúdo é o visual.
- Bloomberg Businessweek, EditStudio: revista; tipografia enorme sobrepondo blocos de cor chapada, imagens sangrando, grid duro, legendas pequenas.
- Programações de cinema e rádio (Film Forum, Metrograph, NTS): o site organizado como grade de programação: dia, hora, o que tem. Tabelas limpas.

## Os 3 modelos (saída /mnt/project-files/big-bar/versao-i/)
A. "Documento" (ref. Dhamaka + mike.computer/Are.na): fundo creme ou branco quente, texto preto, uma coluna larga à esquerda, índice numerado (01 Onde fica, 02 Horário, 03 Cardápio, 04 Música ao vivo, 05 Contato). Cardápio em texto puro com preços alinhados. Âmbar só em marca-texto (highlight) e links. Logo pequeno. Sem foto ou 1 só.
B. "Revista" (ref. Businessweek/EditStudio + bordão do Ma'ono): capa com nome do bar em tipo condensado gigante sobre bloco âmbar chapado, bordão empilhado "CERVEJA GELADA ❉ PROSA BOA ❉ MÚSICA AO VIVO" (ou frase da bio). Seções como páginas de revista com grid duro preto/âmbar/creme, cardápio como tabela de índice de revista. Fotos no máximo 2, recorte seco em preto e branco.
C. "Programação" (ref. cinema/rádio): abertura = "Hoje no Big" com dia/horário calculado em JS (aberto/fechado agora, fallback sem JS) e a grade da semana Ter a Dom com horários e linha para música ao vivo [placeholder]. Cardápio como programação em colunas. Preto com texto creme, âmbar só no que está acontecendo agora. Sem foto.
