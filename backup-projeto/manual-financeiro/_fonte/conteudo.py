# Conteúdo do Manual do Financeiro. Os números dos passos batem com os números vermelhos das imagens.
CAPS = []
def cap(titulo, sub):
    CAPS.append({'titulo': titulo, 'sub': sub, 'itens': []})
def t(titulo, img=None, passos=None, intro=None, dica=None, atencao=None, lado=None, larg=None, obs=None):
    CAPS[-1]['itens'].append(dict(tipo='tarefa', titulo=titulo, img=img, passos=passos or [], intro=intro, dica=dica, atencao=atencao, lado=lado, larg=larg, obs=obs))
def bloco(html):
    CAPS[-1]['itens'].append(dict(tipo='html', html=html))
def quebra():
    CAPS[-1]['itens'].append(dict(tipo='quebra'))

# ------------------------------------------------------------------
cap('Antes de começar', 'Como ler este manual, quem vê o Financeiro e o que cada aba responde.')
bloco('''
<div class="legenda-manual">
  <h3>Como ler este manual</h3>
  <p>Cada assunto é uma <b>tarefa curta</b>. Primeiro vem a imagem da tela, depois os passos ou a explicação. Os números da explicação são os mesmos <b>números vermelhos</b> da imagem.</p>
  <div class="sinais">
    <div><span class="s-num">1</span><p><b>Número vermelho</b><br>Liga a imagem ao texto.</p></div>
    <div><span class="s-box"></span><p><b>Quadro vermelho</b><br>Mostra onde tocar ou o que olhar.</p></div>
    <div><span class="s-bal">Dica</span><p><b>Caixa amarela</b><br>Atalho ou jeito mais fácil.</p></div>
    <div><span class="s-bal" style="background:#14110E">Atenção</span><p><b>Caixa vermelha</b><br>Cuidado: não dá pra desfazer ou pode dar erro.</p></div>
  </div>
  <p class="peq">As imagens usam <b>dados de exemplo</b> de novembro de 2026 (valores, fornecedores e nomes fictícios). Nada aqui é do movimento real do bar.</p>
</div>
<h3 class="h-sec">Quem vê o Financeiro</h3>
<p>O Financeiro aparece só para o <b>dono</b>, no último botão da barra do painel (<b>Financeiro</b>). Funcionário só vê se o dono liberar em <b>Equipe → Permissões</b>. Garçom e caixa, normalmente, não veem nada daqui.</p>
<h3 class="h-sec">As 9 abas e a pergunta que cada uma responde</h3>
<table class="tab mini">
<thead><tr><th>Aba</th><th>Responde</th><th>Quando olhar</th></tr></thead>
<tbody>
<tr><td><b>Resumo</b></td><td>Como está o mês? Quanto vendi, gastei e sobrou?</td><td>Todo dia, depois de fechar</td></tr>
<tr><td><b>A pagar</b></td><td>Quais contas vencem, quais estão atrasadas e quais já paguei?</td><td>Todo dia / ao pagar uma conta</td></tr>
<tr><td><b>A receber</b></td><td>Quanto da maquininha ainda vai cair na conta, e quando?</td><td>Uma vez por semana</td></tr>
<tr><td><b>Fluxo</b></td><td>Vai ter dinheiro pra pagar tudo até o fim do mês?</td><td>Uma vez por semana</td></tr>
<tr><td><b>Contas</b></td><td>Onde está o dinheiro agora: gaveta, banco ou maquininha?</td><td>Quando precisar saber o saldo</td></tr>
<tr><td><b>DRE</b></td><td>O mês deu lucro ou prejuízo, de verdade?</td><td>No fim de cada mês</td></tr>
<tr><td><b>Equipe</b></td><td>Quanto pagar a cada garçom (diária + 10%)?</td><td>No dia de acertar com a equipe</td></tr>
<tr><td><b>Estoque</b></td><td>Quais bebidas estão acabando? Chegou compra?</td><td>Antes de abrir e ao receber mercadoria</td></tr>
<tr><td><b>Relatórios</b></td><td>O que mais vende, por dia, por forma de pagamento, por garçom</td><td>Quando quiser analisar ou mandar pro contador</td></tr>
</tbody></table>
''')
bloco('''
<div style="break-inside:avoid"><h3 class="h-sec">Palavras que aparecem no Financeiro</h3>
<table class="tab faq">
<thead><tr><th>Palavra</th><th>O que quer dizer, sem complicação</th></tr></thead>
<tbody>
<tr><td>Faturamento / Receita bruta</td><td>Tudo o que os clientes pagaram nas contas fechadas, somado. É o “vendi”.</td></tr>
<tr><td>Ticket médio</td><td>Quanto, em média, cada conta (mesa) gastou. Faturamento dividido pelo número de contas.</td></tr>
<tr><td>Taxa da maquininha</td><td>O pedaço que a maquininha fica no débito e no crédito. Dinheiro e Pix não têm taxa.</td></tr>
<tr><td>Bruto e líquido</td><td><b>Bruto</b> é o valor da venda. <b>Líquido</b> é o que sobra depois da taxa, ou seja, o que cai na conta.</td></tr>
<tr><td>CMV (custo do que foi vendido)</td><td>Quanto custou pro bar o que foi vendido: a cerveja que você comprou, a carne do espeto, a batata. Vem do campo “Custo” de cada item no Cardápio.</td></tr>
<tr><td>Despesa</td><td>Toda conta do bar: aluguel, luz, água, internet, fornecedores, diárias, músicos, impostos.</td></tr>
<tr><td>Lucro / Resultado</td><td>O que sobra no fim: vendas, menos taxas, menos custo dos itens, menos despesas.</td></tr>
<tr><td>Margem</td><td>O lucro em porcentagem das vendas. Margem de 20% = de cada R$ 100 vendidos, sobraram R$ 20.</td></tr>
<tr><td>D+0, D+1, D+30</td><td>Em quantos dias o dinheiro cai: no mesmo dia (dinheiro e Pix), no dia seguinte (débito), em 30 dias (crédito).</td></tr>
<tr><td>Sangria / Suprimento</td><td>Sangria: tirar dinheiro da gaveta (ex.: levar ao banco). Suprimento: colocar dinheiro na gaveta (ex.: troco).</td></tr>
<tr><td>DRE</td><td>“Demonstração do Resultado”: a folha que mostra, linha por linha, como as vendas viram lucro (ou prejuízo).</td></tr>
<tr><td>Fluxo de caixa</td><td>O dia a dia do dinheiro: quanto entra, quanto sai e quanto fica em cada dia.</td></tr>
</tbody></table></div>
''')

# ------------------------------------------------------------------
cap('De onde vêm os números', 'O Financeiro não precisa de digitação de vendas: ele lê o que a equipe já faz no painel.')
bloco('''
<div class="fluxo-orig">
 <div class="orig"><span class="et">Vem do Caixa</span><h4>Vendas</h4><p>Cada conta fechada no Caixa entra como venda, com a forma de pagamento (dinheiro, Pix, débito, crédito), os itens, o garçom e os 10%. As vendas de hoje já aparecem na hora. Ao tocar em <b>Encerrar o dia</b>, o dia fica guardado no Financeiro.</p></div>
 <div class="orig"><span class="et">Vem do Cardápio</span><h4>Custo dos itens</h4><p>O campo <b>Custo R$</b> de cada item (só o dono vê) diz quanto aquele item custa pro bar. É com ele que o painel calcula o CMV e o lucro.</p></div>
 <div class="orig"><span class="et">Você lança</span><h4>Contas a pagar</h4><p>Aluguel, luz, fornecedores, diárias, músicos... Você lança em <b>A pagar</b> (ou elas são criadas pelo Estoque e pela aba Equipe). Contas “todo mês” se repetem sozinhas.</p></div>
 <div class="orig"><span class="et">Você ajusta uma vez</span><h4>Taxas e saldo inicial</h4><p>A taxa da maquininha (aba A receber) e quanto tinha no caixa e no banco quando começou a usar o painel (aba Contas).</p></div>
</div>
<div class="cx dica"><b>Dica</b> Quanto mais certinho o dia a dia (fechar toda conta no Caixa, lançar sangria, encerrar o dia, lançar as contas do bar), mais certos ficam os números do Financeiro. Ele só sabe o que foi registrado.</div>
<div class="cx atencao"><b>Atenção</b> Conta de mesa que não foi fechada no Caixa <b>não entra</b> como venda. Antes de encerrar o dia, confira se nenhuma mesa ficou aberta.</div>
<h3 class="h-sec">Duas regras que explicam quase tudo</h3>
<table class="tab faq"><tbody>
<tr><td>Resumo e DRE contam a despesa pelo <b>vencimento</b></td><td>Uma conta que vence em novembro conta como despesa de novembro, paga ou não. Assim o mês mostra o custo real dele.</td></tr>
<tr><td>Fluxo e Contas contam pelo <b>dinheiro de verdade</b></td><td>Entrada só conta quando o dinheiro cai (já sem a taxa). Saída só conta quando você marca a conta como paga, no dia do pagamento.</td></tr>
</tbody></table>
''')

# ------------------------------------------------------------------
cap('Resumo', 'A primeira tela do Financeiro: o mês em quatro números e um gráfico.')
t('Conhecer a tela', 'r01-resumo.png', [
  '<b>Abas do Financeiro.</b> No celular, arraste a fileira para o lado para ver todas.',
  '<b>Mês.</b> As setas ‹ e › trocam o mês. Dá pra ver meses passados e o mês seguinte.',
  '<b>Os quatro números do mês</b> (explicados na próxima tarefa).',
  '<b>Vendas por dia</b> em gráfico. Embaixo vem a lista do que mais vendeu.',
], lado=True)
t('Entender os quatro números', 'r02-numeros.png', [
  '<b>Faturamento:</b> tudo que foi vendido no mês até agora. Embaixo, se subiu (▲ verde) ou caiu (▼ vermelho) em relação ao mesmo pedaço do mês passado.',
  '<b>Despesas até hoje:</b> contas que venceram do dia 1 até hoje. Embaixo, o total do mês todo (incluindo as que ainda vão vencer).',
  '<b>Lucro até hoje:</b> vendas, menos taxas da maquininha, menos o custo dos itens vendidos, menos as despesas até hoje. A <b>margem</b> é esse lucro em %.',
  '<b>Ticket médio:</b> quanto cada conta gastou, em média.',
  'A frase explica a comparação: o mês atual é comparado com o mês passado <b>até o mesmo dia</b>, pra ser justo.',
], obs='<p class="exemplo"><b>No exemplo:</b> até 24/11 o bar vendeu R$ 65.896,70 em 514 contas (ticket de R$ 128,20). Venceram R$ 23.786,90 em contas e sobrou um lucro de R$ 15.837,67, ou 24% das vendas.</p>')
t('Ler o gráfico de vendas por dia', 'r03-grafico.png', [
  'Cada barra é um dia. Quanto mais alta, mais vendeu. A régua da esquerda está em mil reais (3 mil = R$ 3.000).',
  'A <b>barra clara</b> é hoje, que ainda está em andamento.',
  'Os dias sem barra são dias fechados (segunda-feira) ou sem venda.',
], dica='Os picos mostram os dias mais fortes (sexta e sábado). Use isso para decidir em que dia vale ter show, mais garçom ou mais estoque.')
t('O que mais vendeu', 'r04-mais-vendeu.png', [
  'Os 5 itens que mais trouxeram dinheiro no mês.',
  '<b>Qtd</b>: quantas unidades saíram.',
  '<b>Valor</b>: quanto esses itens somaram em vendas.',
])
t('Ver um mês que já terminou', 'r05-mes-passado.png', [
  'Toque na seta <b>‹</b> para voltar ao mês anterior.',
  'Num mês fechado, aparece <b>Despesas</b> (o mês inteiro), não “até hoje”.',
  'O <b>Lucro</b> é o resultado final do mês, igual ao da aba DRE.',
])

# ------------------------------------------------------------------
cap('A pagar', 'Todas as contas do bar: o que vence, o que está atrasado e o que já foi pago.')
t('Conhecer a tela', 'p01-pagar.png', [
  '<b>Totais do mês:</b> quanto ainda vai vencer, quanto está <span style="color:#c00">vencido</span> (atrasado) e quanto já foi pago.',
  '<b>Filtros:</b> Todas, A vencer, Vencidas ou Pagas.',
  '<b>Categoria:</b> mostra só um tipo de conta (aluguel, energia, bebidas, salários...).',
  '<b>A lista de contas.</b> As atrasadas vêm primeiro, depois as que vão vencer e por último as pagas.',
], lado=True, dica='Use as setas do mês (no alto) para ver as contas do mês que vem e se programar.')
t('Ler o cartão de uma conta', 'p02-cartao.png', [
  '<b>Valor</b> da conta.',
  '<b>Situação:</b> <i>Vencida</i> (vermelho, atrasada), <i>A vencer</i> (laranja) ou <i>Paga</i> (verde). A cor da faixa da esquerda acompanha.',
  '<b>Todo mês:</b> conta que se repete sozinha todo mês (aluguel, luz, água...).',
  'Quando vence (ou quando foi paga e de qual conta saiu o dinheiro).',
  'Categoria e fornecedor.',
  'Botões: <b>Marcar como paga</b> e <b>Apagar</b>.',
])
t('Marcar uma conta como paga', 'p03-marcar-paga.png', [
  '<b>Saiu de qual conta?</b> Escolha <i>Caixa (dinheiro)</i> se pagou com dinheiro da gaveta, <i>Banco / Pix</i> se pagou por Pix ou boleto, ou <i>Maquininha</i>.',
  '<b>Pago em:</b> a data do pagamento (já vem com hoje).',
  'Toque em <b>Confirmar pagamento</b>.',
], intro='Toque em <b>Marcar como paga</b> no cartão da conta. Abre este quadro:', dica='Escolher a conta certa faz o saldo da aba <b>Contas</b> bater com a gaveta e com o extrato do banco.')
t('Desfazer um pagamento', 'p04-desfazer.png', [
  '<b>Desfazer pagamento</b>: a conta volta a ficar “a vencer” (ou “vencida”). Use se marcou errado.',
  '<b>Apagar</b>: tira a conta do sistema (veja abaixo).',
])
t('Apagar uma conta', 'p05-apagar.png', [
  '<b>Sim, apagar</b> confirma.',
  '<b>Não</b> desiste.',
], atencao='Apagar <b>não tem volta</b>. Só apague conta lançada por engano ou repetida. Se a conta foi paga, use “Marcar como paga”, não apague.')
t('Ver só as contas atrasadas', 'p06-filtro-vencidas.png', [
  'Toque em <b>Vencidas</b>.',
  'O título mostra quantas contas estão atrasadas. Pague ou confira cada uma.',
], lado=True, dica='Bom hábito: olhar o filtro <b>Vencidas</b> toda manhã. Se a lista estiver vazia, está tudo em dia.')
t('Lançar uma conta nova', 'p07-nova-conta.png', [
  '<b>Descrição:</b> o que é (ex.: Gás de cozinha).',
  '<b>Fornecedor:</b> de quem é (opcional).',
  '<b>Categoria:</b> escolha a mais próxima. É ela que separa as despesas no DRE.',
  '<b>Valor</b> em reais.',
  '<b>Vencimento:</b> o dia que tem que pagar.',
  '<b>Repete todo mês:</b> ligue para contas fixas (aluguel, internet...). O painel cria sozinho a conta do mês atual e a do próximo.',
  'Toque em <b>Adicionar conta</b>.',
], intro='No fim da lista, toque em <b>+ Nova conta a pagar</b>. Preencha:', dica='Conta “todo mês” com valor que muda (luz, água): o painel repete o valor do mês anterior. Quando chegar a fatura, apague a do mês e lance uma nova com o valor certo, <b>sem</b> ligar “Repete todo mês” (a repetição dos próximos meses continua sozinha).')
bloco('''
<div style="break-inside:avoid"><h3 class="h-sec">As categorias</h3>
<table class="tab mini"><thead><tr><th>Categoria</th><th>Use para</th></tr></thead><tbody>
<tr><td>Bebidas</td><td>Cerveja, refrigerante, água, destilados (as compras do Estoque já entram aqui)</td></tr>
<tr><td>Insumos / carnes</td><td>Carne dos espetos, batata, óleo, mandioca, gás, temperos</td></tr>
<tr><td>Aluguel · Energia · Água · Internet</td><td>As contas fixas do salão</td></tr>
<tr><td>Salários / diárias</td><td>Diárias e acertos da equipe (a aba Equipe lança aqui)</td></tr>
<tr><td>Músicos / shows</td><td>Cachê de banda, som, divulgação de show</td></tr>
<tr><td>Impostos</td><td>Simples Nacional, taxas da prefeitura</td></tr>
<tr><td>Manutenção · Outros</td><td>Consertos; gelo, carvão, limpeza e o que não couber nas outras</td></tr>
</tbody></table></div>
''')

# ------------------------------------------------------------------
cap('A receber', 'O dinheiro das maquininhas que ainda vai cair na conta, já descontada a taxa.')
t('Conhecer a tela', 'a01-receber.png', [
  '<b>A receber:</b> quanto das vendas no débito e no crédito ainda vai cair, já sem a taxa.',
  '<b>Taxas no mês:</b> quanto a maquininha ficou de taxa neste mês.',
  '<b>Taxas e prazos:</b> a % de taxa de cada forma de pagamento. Digite a taxa da sua maquininha e toque fora do campo: salva sozinho.',
  'Escolha ver o que <b>vai cair</b> ou o que <b>já caiu</b> neste mês.',
  'A tabela, um pagamento por linha (explicada abaixo).',
], lado=True, atencao='A taxa digitada vale para <b>todas</b> as vendas, inclusive as antigas. Se a maquininha mudar de taxa, os números do passado também mudam.')
t('Ler uma linha da tabela', 'a02-linha.png', [
  '<b>Cai em:</b> o dia que o dinheiro entra na conta, e a forma (débito, crédito...).',
  '<b>Venda:</b> o dia em que a venda foi feita.',
  '<b>Bruto:</b> o total vendido naquela forma, naquele dia.',
  '<b>Taxa:</b> o que a maquininha desconta.',
  '<b>Líquido:</b> o que realmente cai na conta.',
], obs='<p class="exemplo"><b>No exemplo:</b> em 24/11 o bar vendeu R$ 121,00 no débito. Com taxa de 1,5% (R$ 1,82), caem R$ 119,18 no dia seguinte, 25/11. No crédito, o dinheiro de 27/10 só cai em 26/11.</p>')
t('Conferir o que já caiu', 'a03-recebidos.png', [
  'Toque em <b>Recebidos no mês</b>.',
  'A lista <b>Já caiu</b> mostra tudo que entrou neste mês, do mais novo para o mais velho. Compare com o extrato do banco.',
], lado=True, dica='Se um valor da lista não apareceu no extrato, ligue para a maquininha. Esta tela é a sua conferência.')

# ------------------------------------------------------------------
cap('Fluxo de caixa', 'O dinheiro dia a dia: quanto entra, quanto sai e quanto sobra no fim do mês.')
t('Conhecer a tela', 'x01-fluxo.png', [
  '<b>Saldo no início:</b> quanto tinha (caixa + banco) no primeiro dia do mês.',
  '<b>Entradas:</b> todo o dinheiro que cai no mês, já sem taxa (inclui o que ainda vai cair até o fim do mês).',
  '<b>Saídas:</b> todas as contas do mês (pagas e as que ainda vão vencer).',
  '<b>Saldo no fim:</b> quanto deve sobrar no último dia do mês, se tudo acontecer como previsto.',
  'Cada linha é um dia: <b>Entra</b>, <b>Sai</b> e o <b>Saldo</b> depois daquele dia.',
  'Linha pequena embaixo: sangria e suprimento do dia. Eles só levam dinheiro da gaveta pro banco (ou o contrário); não mudam o saldo total.',
], lado=True)
t('Hoje e os dias previstos', 'x02-hoje.png', [
  'A linha destacada é <b>hoje</b>. Contas vencidas e não pagas aparecem aqui, como saída de hoje.',
  'As linhas apagadas, escritas <b>previsto</b>, são o futuro: maquininha que vai cair e contas que vão vencer.',
], dica='Se o saldo de algum dia futuro ficar <b>negativo</b>, é sinal de que vai faltar dinheiro naquele dia. Dá tempo de negociar a data com o fornecedor ou guardar dinheiro antes.')

# ------------------------------------------------------------------
cap('Contas', 'Onde está o dinheiro agora: gaveta, banco e maquininha.')
t('Ver os saldos', 'c01-contas.png', [
  '<b>Caixa:</b> dinheiro vivo na gaveta e no cofre. Sobe com vendas em dinheiro e suprimentos; desce com sangrias e contas pagas “do caixa”.',
  '<b>Banco / Pix:</b> Pix, cartões que já caíram e o dinheiro das sangrias depositado. Desce com as contas pagas pelo banco.',
  '<b>Maquininha:</b> débito e crédito vendidos que ainda não caíram (mostra o próximo dia que cai).',
  '<b>Total disponível:</b> caixa + banco, o que dá pra usar hoje.',
  '<b>Com a maquininha:</b> somando o que ainda vai cair.',
  '<b>Saldo inicial:</b> preencha <b>uma vez só</b>, com quanto tinha no caixa e no banco no dia em que começou a usar o painel. Toque em <b>Salvar saldo inicial</b>.',
], lado=True, atencao='Se o saldo do <b>Caixa</b> não bater com a gaveta, quase sempre faltou lançar uma sangria, um suprimento, ou uma conta foi marcada como paga pela conta errada.')

# ------------------------------------------------------------------
cap('DRE', 'A folha do mês: como as vendas viram lucro, linha por linha.')
t('Ler o DRE do mês', 'd01-dre.png', [
  '<b>Receita bruta:</b> tudo que foi vendido no mês.',
  '<b>Taxas de cartão:</b> o que a maquininha ficou.',
  '<b>Receita líquida:</b> o que sobra das vendas depois das taxas.',
  '<b>CMV:</b> quanto custou pro bar o que foi vendido (bebida comprada, carne, batata...).',
  '<b>Lucro bruto:</b> o que sobra das vendas depois de pagar a mercadoria.',
  '<b>Despesas</b> do mês, separadas por categoria (as mesmas da aba A pagar).',
  '<b>Total de despesas.</b>',
  '<b>Resultado:</b> o lucro (ou prejuízo, em vermelho) do mês.',
  '<b>Margem:</b> o resultado em porcentagem das vendas.',
], lado=True, larg=88)
bloco('''
<div class="conta-ex" style="break-inside:avoid"><h3 class="h-sec">A conta do exemplo, passo a passo</h3>
<table class="tab mini conta"><tbody>
<tr><td>Vendas do mês (receita bruta)</td><td>R$ 65.896,70</td></tr>
<tr><td>− Taxas das maquininhas</td><td>− R$ 588,93</td></tr>
<tr><td><b>= Receita líquida</b></td><td><b>R$ 65.307,77</b></td></tr>
<tr><td>− Custo do que foi vendido (CMV)</td><td>− R$ 25.683,20</td></tr>
<tr><td><b>= Lucro bruto</b></td><td><b>R$ 39.624,57</b></td></tr>
<tr><td>− Despesas (aluguel, luz, bebidas, diárias...)</td><td>− R$ 25.826,90</td></tr>
<tr><td><b>= Resultado do mês</b></td><td><b>R$ 13.797,67</b></td></tr>
<tr><td>Margem: 13.797,67 ÷ 65.896,70</td><td><b>20,9%</b></td></tr>
</tbody></table>
<p class="peq">Ou seja: de cada R$ 100 vendidos em novembro, sobraram cerca de R$ 21 pro bar.</p></div>
''')
t('Colocar o custo dos itens no Cardápio', 'd02-custo.png', [
  'O <b>preço</b> de venda do item.',
  '<b>Custo R$:</b> quanto aquele item custa pro bar (ex.: a garrafa comprada, ou a porção de batata crua + óleo). Só o dono vê este campo.',
  'Ao lado aparece a <b>margem</b> do item: quanto do preço sobra depois do custo.',
], intro='Vá em <b>Cardápio</b>, ache o item e preencha o custo. Toque em <b>Salvar</b> no fim da tela.', dica='Item <b>sem custo</b> é contado como 35% do preço. Para o DRE ficar certo, preencha pelo menos o custo dos itens que mais vendem (veja em Relatórios).')
bloco('''
<div class="cx atencao"><b>Atenção</b> No DRE as despesas contam pelo <b>vencimento</b>, pagas ou não. Uma compra grande de bebida que vence no mês deixa o resultado daquele mês menor, mesmo que a bebida seja vendida no mês seguinte.</div>
''')

# ------------------------------------------------------------------
cap('Equipe', 'O acerto dos garçons: diária mais os 10% de serviço de cada um.')
t('Fazer o acerto', 'e01-acerto.png', [
  'Escolha o período: <b>Hoje</b>, <b>7 dias</b> ou <b>Este mês</b>.',
  '<b>Total a pagar:</b> a soma do acerto de todos no período.',
  '<b>Serviço recolhido:</b> o total dos 10% cobrados nas contas (só quando a chave dos 10% estava ligada no Caixa).',
  'Quanto cada garçom tem a receber.',
  'A conta: quanto vendeu, quantas contas atendeu, quantos dias trabalhou × diária, mais os 10% das contas dele.',
  '<b>Diária</b> de cada um. Mude o valor e toque fora: salva sozinho.',
  '<b>Lançar em contas a pagar</b>: cria uma conta “Acerto” para cada garçom, na categoria Salários, vencendo hoje.',
], lado=True, obs='<p class="exemplo"><b>No exemplo:</b> o Zé trabalhou 20 dias × R$ 80,00 = R$ 1.600,00, mais R$ 396,90 de 10% das contas dele. Acerto: <b>R$ 1.996,90</b>.</p>')
bloco('''
<div class="cx dica"><b>Dica</b> “Dia trabalhado” é cada dia em que o garçom teve pelo menos uma conta no nome dele. Os 10% vão para o garçom que atendeu a mesa.</div>
<div class="cx atencao"><b>Atenção</b> Toque em <b>Lançar</b> só <b>uma vez</b> por período. Se tocar de novo, as contas são criadas em dobro (aí é só apagar as repetidas em A pagar). E se você já lança as diárias na mão em A pagar, não use este botão para o mesmo período.</div>
''')

# ------------------------------------------------------------------
cap('Estoque', 'As bebidas: o que tem, o que está acabando e a entrada das compras.')
t('Ver o estoque', 's01-estoque.png', [
  '<b>Acabando:</b> aviso das bebidas que chegaram no mínimo ou abaixo. Hora de pedir.',
  'Cada bebida, com o <b>mínimo</b> que deve ter.',
  '<b>− e +</b>: acertam a quantidade na mão (depois de contar a geladeira, por exemplo).',
  'A barra mostra o quanto tem: cheia é bastante, curta e rosa é pouco.',
  'A etiqueta <b>Acabando</b> marca a bebida abaixo do mínimo.',
], lado=True, dica='O estoque <b>baixa sozinho</b> quando o garçom envia o pedido da mesa, se o nome da bebida no estoque for igual ao nome no Cardápio. Quando cai abaixo do mínimo, aparece um aviso no painel.')
t('Lançar uma compra que chegou', 's02-entrada.png', [
  '<b>Bebida</b> que chegou. Se for nova, escolha <b>+ Outra bebida…</b> e digite o nome.',
  '<b>Quantidade</b> em unidades (garrafas, latas).',
  '<b>Custo total</b> da compra em reais.',
  '<b>Criar conta a pagar:</b> deixe ligado para o painel já lançar a conta do fornecedor (categoria Bebidas).',
  '<b>Fornecedor.</b>',
  '<b>Vencimento</b> do boleto (vem com 7 dias).',
  'Toque em <b>Lançar entrada</b>. A quantidade soma no estoque.',
], dica='Bebida nova começa com mínimo de 6 unidades. Use o nome igualzinho ao do Cardápio para a baixa automática funcionar.')

# ------------------------------------------------------------------
cap('Relatórios', 'As vendas por período, prontas para copiar no WhatsApp ou numa planilha.')
t('Escolher o período', 'l01-relatorios.png', [
  'Atalhos: <b>Hoje</b>, <b>7 dias</b>, <b>Este mês</b>, <b>Mês passado</b>.',
  'Ou escolha as datas <b>De</b> e <b>Até</b>.',
  'Total vendido no período, número de contas e ticket médio.',
  '<b>Copiar</b>: copia a tabela. Depois é só colar no WhatsApp, no e-mail do contador ou no Excel.',
], lado=True, intro='Os relatórios são: vendas <b>por dia</b>, <b>por forma de pagamento</b>, <b>itens que mais venderam</b>, <b>itens que menos venderam</b> e <b>por garçom</b>.')
t('Por forma de pagamento', 'l02-formas.png', [
  'Quanto entrou em cada forma (dinheiro, Pix, débito, crédito).',
  'A % de cada uma no total. Ajuda a ver quanto vai embora em taxa de cartão.',
])
t('Por garçom', 'l03-garcom.png', [
  '<b>Contas</b> que cada garçom atendeu.',
  '<b>Vendido</b>: quanto as mesas dele somaram.',
  '<b>Serviço</b>: os 10% das contas dele.',
])
t('Itens que menos venderam', 'l04-menos.png', [
  '<b>Copiar</b>, como nas outras tabelas.',
], intro='Os 5 itens que menos saíram no período. Bom para decidir o que tirar do cardápio, fazer promoção ou comprar menos.')

# ------------------------------------------------------------------
cap('Rotina do financeiro e dúvidas', 'Uma página para deixar à mão.')
bloco('''
<div class="rotina">
 <div class="fase"><h4><span>1</span>Todo dia</h4><ul>
  <li>Depois de <b>Encerrar o dia</b> no Caixa, abrir o <b>Resumo</b>.</li>
  <li>Em <b>A pagar</b>, filtro <b>Vencidas</b>: tem algo atrasado?</li>
  <li>Pagou alguma conta? <b>Marcar como paga</b>, com a conta certa.</li>
  <li>Chegou bebida? <b>Estoque → Lançar entrada</b>.</li>
  <li>Olhar o aviso <b>Acabando</b> antes de abrir.</li>
 </ul></div>
 <div class="fase"><h4><span>2</span>Toda semana</h4><ul>
  <li><b>A receber → Recebidos no mês</b>: conferir com o extrato.</li>
  <li><b>Fluxo</b>: algum dia futuro com saldo negativo?</li>
  <li>Lançar as contas novas que chegaram (boletos, faturas).</li>
  <li><b>Equipe</b>: acerto da semana (7 dias) e lançar uma vez.</li>
  <li>Contar a geladeira e acertar com − e +.</li>
 </ul></div>
 <div class="fase"><h4><span>3</span>Todo mês</h4><ul>
  <li>Ajustar valor da luz e da água quando chegar a fatura.</li>
  <li>Ler o <b>DRE</b> do mês que fechou.</li>
  <li><b>Relatórios → Mês passado</b>: copiar e mandar pro contador.</li>
  <li>Ver os itens que menos venderam.</li>
  <li>Conferir a taxa da maquininha e o custo dos itens do Cardápio.</li>
 </ul></div>
</div>
''')
bloco('''
<div style="break-inside:avoid"><h3 class="h-sec">Deu problema?</h3>
<table class="tab faq">
<thead><tr><th>O que aconteceu</th><th>O que fazer</th></tr></thead>
<tbody>
<tr><td>As vendas de ontem não aparecem</td><td>Confira se o caixa tocou em <b>Encerrar o dia</b>. As vendas do dia aberto aparecem na hora; as contas que não foram fechadas no Caixa não entram.</td></tr>
<tr><td>O lucro parece alto (ou baixo) demais</td><td>Veja se as contas do mês foram lançadas em A pagar e se os itens que mais vendem têm <b>custo</b> no Cardápio.</td></tr>
<tr><td>O caixa não bate com a gaveta</td><td>Faltou lançar sangria/suprimento no Caixa, ou uma conta foi paga “do caixa” e marcada como banco (ou o contrário). Use <b>Desfazer pagamento</b> e marque de novo.</td></tr>
<tr><td>O banco não bate com o extrato</td><td>Confira o <b>Saldo inicial</b> (aba Contas), a <b>taxa</b> da maquininha (aba A receber) e se toda conta paga foi marcada.</td></tr>
<tr><td>Uma conta aparece duas vezes</td><td>Foi lançada em dobro (ou o botão Lançar da aba Equipe foi tocado duas vezes). Apague a repetida.</td></tr>
<tr><td>A conta de luz deste mês veio diferente</td><td>Em A pagar, apague a do mês e lance uma nova com o valor certo, <b>sem</b> ligar “Repete todo mês” (os próximos meses continuam sendo criados sozinhos).</td></tr>
<tr><td>O estoque não baixa sozinho</td><td>O nome da bebida no Estoque tem que ser igual ao do Cardápio (ex.: “Heineken 600 ml”).</td></tr>
<tr><td>Um funcionário precisa ver o Financeiro</td><td>Equipe → pessoa → <b>Permissões</b>, e libere o Financeiro. Pense bem: ele verá lucro, salários e custos.</td></tr>
</tbody></table></div>
''')
