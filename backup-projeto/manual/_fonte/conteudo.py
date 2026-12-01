# Conteúdo do Manual do Big. Cada capítulo tem tarefas; cada tarefa tem imagem e passos.
# Os números dos passos batem com os números vermelhos das imagens.

CAPS = []

def cap(titulo, sub, cor='ambar'):
    CAPS.append({'titulo': titulo, 'sub': sub, 'itens': []})

def t(titulo, img=None, passos=None, intro=None, dica=None, atencao=None, lado=None, larg=None, obs=None):
    CAPS[-1]['itens'].append(dict(tipo='tarefa', titulo=titulo, img=img, passos=passos or [], intro=intro, dica=dica, atencao=atencao, lado=lado, larg=larg, obs=obs))

def bloco(html):
    CAPS[-1]['itens'].append(dict(tipo='html', html=html))

def quebra():
    CAPS[-1]['itens'].append(dict(tipo='quebra'))

# ------------------------------------------------------------------
cap('Antes de começar', 'Como ler este manual, os dois endereços e quem usa o quê.')
bloco('''
<div class="legenda-manual">
  <h3>Como ler este manual</h3>
  <p>Cada assunto é uma <b>tarefa curta</b>, com o nome do que você quer fazer (por exemplo: <i>Mudar um preço</i>). Primeiro vem a imagem da tela, depois os passos. Os números dos passos são os mesmos números vermelhos da imagem.</p>
  <div class="sinais">
    <div><span class="s-num">1</span><p><b>Número vermelho</b><br>É o passo. Siga na ordem: 1, 2, 3...</p></div>
    <div><span class="s-box"></span><p><b>Quadro vermelho</b><br>Mostra onde tocar ou o que olhar.</p></div>
    <div><span class="s-circ"></span><p><b>Círculo vermelho</b><br>Destaque principal da tela.</p></div>
    <div><span class="s-bal">Toque aqui</span><p><b>Balão com seta</b><br>Explica um botão sem precisar ler o texto.</p></div>
  </div>
  <div class="cx dica"><b>Dica</b> Caixa amarela: um atalho ou um jeito mais rápido.</div>
  <div class="cx atencao"><b>Atenção</b> Caixa vermelha: algo que não dá pra desfazer, ou que pode dar problema.</div>
  <p class="peq">As imagens usam <b>dados de exemplo</b> (mesas, valores, nomes e e-mails fictícios). Nada aqui é do movimento real do bar.</p>
</div>
''')
bloco('''
<h3 class="h-sec">Os dois endereços</h3>
<div class="duas">
  <div class="cartao"><span class="et">Para os clientes</span><h4>O site</h4><p class="url">dennys067.github.io/big-bar/letreiro/</p><p>Mostra cardápio com preços, shows, horário, se o bar está aberto agora, endereço e WhatsApp. Ninguém precisa de senha.</p></div>
  <div class="cartao escuro"><span class="et">Para a equipe</span><h4>O painel</h4><p class="url">dennys067.github.io/big-bar/letreiro/admin.html</p><p>Onde o dono, o caixa e os garçons trabalham: comandas, caixa, cardápio, shows, financeiro e equipe. Precisa de e-mail e senha.</p></div>
</div>
<div class="cx dica"><b>Dica</b> No celular, abra o painel e use “Adicionar à tela inicial” no menu do navegador. Ele vira um ícone igual a um aplicativo.</div>
<div class="cx dica"><b>Dica</b> Tudo o que o painel salva vai para a internet na hora. O site, os celulares dos garçons e o computador do caixa veem a mesma coisa em poucos segundos.</div>
''')
bloco('''
<div style="break-inside:avoid"><h3 class="h-sec">Quem usa o quê</h3>
<table class="tab">
<thead><tr><th></th><th>Dono</th><th>Caixa</th><th>Garçom</th></tr></thead>
<tbody>
<tr><td>Comandas: abrir mesa, lançar e enviar pedido</td><td>✔</td><td>✔</td><td>✔</td></tr>
<tr><td>Pedir a conta, transferir ou juntar mesas</td><td>✔</td><td>✔</td><td>✔</td></tr>
<tr><td>Cancelar item já enviado</td><td>✔</td><td>✔</td><td>—</td></tr>
<tr><td>Caixa: receber, sangria, fechamento do dia</td><td>✔</td><td>✔</td><td>—</td></tr>
<tr><td>Cardápio, horários, shows e infos do site</td><td>✔</td><td>se liberado</td><td>se liberado</td></tr>
<tr><td>Mesas e QR Codes</td><td>✔</td><td>se liberado</td><td>—</td></tr>
<tr><td>Financeiro (contas, DRE, estoque, relatórios)</td><td>✔</td><td>se liberado</td><td>—</td></tr>
<tr><td>Equipe: convidar e liberar acessos</td><td>✔</td><td>—</td><td>—</td></tr>
</tbody></table>
<p class="peq">Essa é a divisão padrão. O dono pode liberar ou tirar cada parte de cada pessoa, com “Só ver” ou “Alterar” (capítulo 10). Cada pessoa só vê no menu as abas que pode usar.</p></div>
''')

# ------------------------------------------------------------------
cap('Primeiros passos no painel', 'Entrar, conhecer a tela inicial e abrir ou fechar o bar.')
t('Entrar no painel', 'p01-entrar.png', [
  'Digite o seu <b>e-mail</b> (o mesmo do convite).',
  'Digite a sua <b>senha</b>. O olhinho mostra o que você digitou.',
  'Toque em <b>Entrar</b>.',
], intro='Abra o endereço do painel no navegador do celular ou do computador.',
 dica='Esqueceu a senha? Toque em <b>Esqueci a senha</b> embaixo do botão, ou peça ao dono um <b>Link de senha</b> pela aba Equipe.')
t('Conhecer a tela inicial', 'p02-inicio.png', [
  '<b>Menu</b>: cada aba é uma parte do painel. Você só vê as abas que pode usar.',
  '<b>Placa Aberto/Fechado</b>: é a mesma placa que aparece no site.',
  '<b>Hoje</b>: dia, horário, itens esgotados, próximo show, mesas ocupadas e quanto já vendeu.',
  '<b>Atalhos</b> para o que mais se faz no dia: mudar preço, novo show, horários, aviso do dia, comandas e caixa.',
])
t('Abrir ou fechar o bar no site', 'p04-placa-fechado.png', [
  'Toque na placa uma vez. Ela vira de <b>ABERTO</b> para <b>FECHADO</b> (ou ao contrário) e já salva sozinha.',
], intro='Use quando abrir mais tarde, fechar mais cedo ou não abrir num dia de funcionamento.',
 dica='O site também calcula sozinho “Aberto agora” pelos horários da semana. A placa serve para os dias fora do normal.', lado=True)
t('Ver o site e sair', 'p03-topo.png', [
  '<b>Ver site</b> abre o site como o cliente vê, para conferir uma mudança.',
  '<b>Sair</b> desconecta deste aparelho. Use em celular emprestado ou computador de uso geral.',
], lado=True)

# ------------------------------------------------------------------
cap('O site que o cliente vê', 'O que aparece no site e de onde vem cada informação.')
t('A parte de cima do site', 'w01-site-topo.png', [
  '<b>Aviso do dia</b>: faixa amarela no topo. Vem de <i>Infos → Aviso do dia</i>.',
  '<b>Aberto agora / Fechado</b>: calculado pelos horários e pela placa do Início.',
  '<b>Horário</b> da semana. Vem da aba <i>Horários</i>.',
  '<b>Chamar no WhatsApp</b>: abre conversa com o número cadastrado em <i>Infos</i>.',
  '<b>Menu do site</b>: leva para Cardápio, Shows, Onde fica e WhatsApp.',
])
t('Agenda de shows', 'w02-site-shows.png', [
  'Os próximos shows saem da aba <i>Shows</i> do painel. Show com data que já passou some sozinho do site.',
])
t('Onde fica', 'w04-site-onde.png', [
  'Endereço, horários, WhatsApp e Instagram. Tudo vem da aba <i>Infos</i> e da aba <i>Horários</i>.',
])
t('O site no celular', 'w05-site-celular.png', [], intro='A maioria dos clientes abre o site pelo celular. É o mesmo conteúdo, arrumado para a tela pequena. O cardápio mostra os preços e o selo <b>Esgotado hoje</b> quando você marca no painel.', lado=True,
  obs='<table class="tab mini"><thead><tr><th>No site</th><th>Onde mudar no painel</th></tr></thead><tbody><tr><td>Aberto / Fechado</td><td>Início (placa) e Horários</td></tr><tr><td>Aviso no topo</td><td>Infos → Aviso do dia</td></tr><tr><td>Cardápio e preços</td><td>Cardápio</td></tr><tr><td>Shows</td><td>Shows</td></tr><tr><td>Endereço e WhatsApp</td><td>Infos</td></tr></tbody></table>')

# ------------------------------------------------------------------
cap('Cardápio', 'Mudar preço, marcar esgotado, editar e criar itens.')
t('Conhecer um item do cardápio', 'c01-cardapio.png', [
  '<b>Preço de venda</b>. É o que aparece no site e na comanda.',
  '<b>Custo e margem</b>: quanto o item custa para o bar. Só o dono vê. Serve para o DRE e para a margem.',
  '<b>Esgotado hoje</b>: liga e desliga o selo de esgotado.',
  '<b>Editar</b>: muda nome e descrição (peso, acompanhamentos).',
  '<b>Apagar</b>: tira o item do cardápio. O painel pergunta antes.',
], intro='O cardápio é dividido em Porções, Espetos e Bebidas. Os botões no topo da tela pulam direto para cada parte.')
t('Mudar um preço', 'c02-salvar.png', [
  'Toque no preço e digite o novo valor (ex.: <b>36,00</b>).',
  'A barra preta embaixo avisa que tem mudança sem salvar. Toque em <b>Salvar</b>.',
], dica='Dá para mudar vários preços e salvar uma vez só no final.',
 atencao='Se sair da tela sem tocar em Salvar, a mudança se perde.')
t('Marcar “Esgotado hoje”', 'c04-esgotado.png', [
  'Ligue a chave <b>Esgotado hoje</b> do item.',
  'O item ganha o selo. No site ele aparece como esgotado, e o garçom não consegue lançar. Depois toque em <b>Salvar</b>.',
], dica='No dia seguinte, desligue a chave e salve de novo.', lado=True)
t('Editar nome e descrição', 'c03-editar.png', [
  '<b>Nome</b> do item, como aparece no site e na comanda.',
  '<b>Peso / descrição</b>: ex.: “400 g · com molho”.',
  'Toque em <b>Fechar</b> e depois em <b>Salvar</b>.',
], dica='Item sem preço aparece no site como “consulte”. Se o garçom lançar, o painel pergunta quanto cobrar.', lado=True)
t('Criar um item novo', 'c05-novo-item.png', [
  'No fim de cada lista, toque em <b>+ Novo item</b>. Preencha nome, preço e descrição e toque em <b>Salvar</b>.',
])

# ------------------------------------------------------------------
cap('Horários, shows e informações', 'O que aparece no site sobre quando abre, quem toca e onde fica.')
t('Mudar os horários da semana', 'h01-horarios.png', [
  'Cada dia da semana tem um cartão.',
  'Chave <b>Fechado</b> ligada: o bar não abre nesse dia (ex.: segunda).',
  '<b>Abre às</b>: hora em que abre.',
  '<b>Fecha às</b>: hora em que fecha. Pode passar da meia-noite (ex.: 02:00).',
  'Toque em <b>Salvar</b>.',
])
t('Cadastrar um show', 's01-shows.png', [
  '<b>Escolher foto</b> do cartaz (opcional). Pode ser foto do celular.',
  '<b>Data</b> do show.',
  '<b>Hora</b> em que começa.',
  '<b>Artista ou banda</b>.',
  '<b>Estilo</b>: sertanejo, pagode, samba...',
  '<b>Apagar show</b> tira da agenda.',
  'Toque em <b>Salvar</b>.',
], intro='Para um show novo, toque em <b>+ Novo show</b> no fim da lista e preencha o cartão que aparece.')
t('Informações e aviso do dia', 'i01-infos.png', [
  '<b>Ponto de referência</b>: como achar o bar.',
  '<b>Rua e número</b>.',
  '<b>Cidade</b>.',
  '<b>WhatsApp</b> com DDD. É para onde vai o botão do site.',
  '<b>Aviso do dia</b>: até 120 letras. Ex.: “Hoje tem música ao vivo a partir das 20h”.',
  'Chave <b>Mostrar no site</b>: liga e desliga a faixa sem apagar o texto.',
  '<b>Como fica no site</b>: prévia da faixa.',
  'Toque em <b>Salvar</b>.',
])

# ------------------------------------------------------------------
cap('Comandas: o dia a dia do garçom', 'Abrir mesa, lançar, enviar pedido, pedir conta e trocar de mesa.')
t('A tela de Comandas', 'g01-comandas-cel.png', [
  '<b>Filtros</b>: Todas, só Ocupadas ou só quem Pediu conta.',
  '<b>Mesa livre</b>: borda tracejada.',
  '<b>Mesa ocupada</b>: preta, com garçom, hora que abriu e total.',
  '<b>Pediu a conta</b>: amarela, com a hora do pedido.',
], intro='É a primeira tela do garçom. Toque numa mesa para abrir a comanda dela.', lado=True,
 dica='A bolinha amarela no canto da mesa quer dizer que tem item lançado e ainda não enviado.')
t('Lançar o primeiro pedido', 'g02-mesa-livre.png', [
  '<b>Mais pedidos</b>: os itens que mais saíram nos últimos 30 dias. Um toque lança 1.',
  '<b>Categorias</b>: Porções, Espetos e Bebidas, com a lista completa embaixo.',
], intro='Toque numa mesa livre. Ela abre vazia, e a hora de abertura é marcada no primeiro item.', lado=True,
 dica='Cada toque no mesmo item soma mais 1. O número aparece no cantinho do botão.')
t('Buscar no cardápio', 'g03-busca.png', [
  'Digite parte do nome: “heine”, “batata”, “600”. A lista mostra só o que combina.',
], lado=True)
t('Ajustar antes de enviar', 'g04-itens-novos.png', [
  '<b>− e +</b>: muda a quantidade.',
  '<b>Obs.</b>: escreva o pedido especial (ex.: “bem sequinha”, “sem cebola”). Sai no papel da cozinha.',
  '<b>Tirar</b>: remove o item que ainda não foi enviado.',
  'A barra embaixo mostra quantos itens novos e o valor. É ali que você envia.',
], lado=True)
t('Espeto com sabor e adicionais', 'g05-combo.png', [
  '<b>Sabor</b>: escolha um (obrigatório nos combos).',
  '<b>Adicionais</b>: arroz, farofa, vinagrete, salada. Cada um soma no preço.',
], intro='Ao lançar um combo de espeto (Simples, Completo, Avulso), a comanda pede o sabor.', lado=True,
 atencao='Sem escolher o sabor, o painel não deixa enviar e mostra qual item falta.')
t('Enviar o pedido (dois toques)', 'g06-confirmar.png', [
  'Toque em <b>Enviar pedido</b>. A barra fica vermelha e o botão vira <b>Confirmar envio</b>.',
  'Toque de novo em até 5 segundos para enviar de verdade.',
], intro='O envio tem dois toques para evitar pedido sem querer (celular no bolso, toque duplo).', lado=True,
 dica='Pedido com 10 ou mais do mesmo item, ou em mesa que já pediu a conta, mostra uma pergunta “Conferir antes de enviar”.')
t('Pedido enviado', 'g07-enviado.png', [
  '<b>Garçom da mesa</b>: dá para trocar aqui.',
  '<b>Já enviados</b>: cada item com a hora e quem lançou. Se a impressora estiver ligada, o papel sai no bar e na cozinha.',
], lado=True)
t('Pedir a conta', 'g08-acoes.png', [
  '<b>Pedir conta</b>: a mesa fica amarela e aparece no topo da lista do caixa.',
  '<b>Transferir / juntar</b>: muda a comanda de mesa (veja a próxima tarefa).',
], lado=True)
t('Desfazer o pedido de conta', 'g10-conta-pedida.png', [
  'O aviso mostra a hora em que a conta foi pedida.',
  '<b>Desfazer pedido de conta</b>: use se o cliente resolveu pedir mais alguma coisa.',
], lado=True)
t('Transferir ou juntar mesas', 'g09-transferir.png', [
  'Em <b>Levar tudo para</b>, escolha a mesa de destino. A lista diz se ela está livre ou ocupada.',
  'Toque em <b>Mover</b>.',
], intro='Mesa livre: a comanda muda de lugar. Mesa ocupada: as duas viram uma conta só.', lado=True)
t('Comanda avulsa (sem mesa)', 'd02-avulsa.png', [
  'No fim da tela de Comandas, toque em <b>+ Comanda avulsa</b>.',
], intro='Para quem está no balcão, em pé ou num grupo que muda de mesa.')
t('Dar nome à comanda avulsa', 'd03-avulsa-form.png', [
  'Escreva um nome fácil: “Marcão”, “Aniversário da Lu”.',
  'Toque em <b>Abrir comanda</b>. Ela aparece na grade com o nome.',
])
t('Item sem preço no cardápio', 'd06-sem-preco.png', [
  'Digite quanto cobrar agora.',
  'Toque em <b>Lançar</b>.',
], dica='Para ficar fixo, ponha o preço na aba Cardápio.')
t('Trocar garçom e cancelar item enviado', 'd04-mesa-dono.png', [
  '<b>Garçom da mesa</b>: as vendas contam para quem estiver aqui no fechamento.',
  '<b>Cancelar 1</b>: tira uma unidade de um item já enviado. Só dono e caixa veem esse botão. Fica registrado no histórico.',
], lado=True)
t('Botões da mesa (dono e caixa)', 'd05-mesa-acoes.png', [
  '<b>Pedir conta</b>.',
  '<b>Receber no caixa</b>: vai direto para a conta desta mesa.',
  '<b>Transferir / juntar</b>.',
  '<b>Imprimir pedido de novo</b>: manda o pedido de novo para a impressora térmica.',
])

# ------------------------------------------------------------------
cap('QR Code nas mesas', 'O cliente vê a comanda pelo celular e chama o garçom.')
t('Quantas mesas e imprimir os QR Codes', 'q01-mesas-qr.png', [
  '<b>Número de mesas</b> do bar.',
  'Toque em <b>Salvar</b>. Mesas novas ganham QR Code na hora.',
  '<b>Marcar todas / Desmarcar todas</b>.',
  '<b>Imprimir marcadas</b>: sai 4 por folha A4. É só recortar e colar na mesa.',
  'Cada cartão é uma mesa.',
], lado=True)
t('O cartão de cada mesa', 'q02-qr-card.png', [
  '<b>Imprimir</b>: marca ou desmarca para a impressão.',
  '<b>Abrir</b>: abre a página da mesa, igual o cliente vê.',
  '<b>Trocar código</b>: cria um QR novo. O QR antigo para de funcionar.',
], atencao='Depois de trocar o código, imprima o QR novo daquela mesa. O papel antigo não abre mais nada.')
t('O que o cliente vê ao ler o QR', 'q03-mesa-cliente.png', [
  'O número da mesa.',
  '<b>Chamar garçom</b>: avisa o painel na hora.',
  '<b>Atualizar</b>: a comanda também se atualiza sozinha a cada 20 segundos.',
  '<b>Total</b> da mesa, com serviço e desconto quando tiver.',
], intro='O cliente só vê os itens já enviados. Ele não consegue lançar, pagar nem mudar nada.', lado=True)
t('Depois que o cliente chama', 'q04-chamou.png', [
  'O cliente vê a confirmação “O garçom foi chamado e já está vindo”.',
], lado=True, dica='Para evitar brincadeira, cada mesa só consegue chamar de novo depois de 2 minutos.')
t('O chamado chega no painel', 'g11-chamado.png', [
  'Barra no topo: qual mesa chamou e há quanto tempo. O aparelho toca e vibra (no Android).',
  '<b>Já vou</b>: tira o aviso e a mesa sabe que alguém está indo.',
  'Na grade, a mesa ganha o selo vermelho <b>Chamando</b>.',
], lado=True, dica='O aviso toca de novo a cada 1 minuto, até 3 vezes, se ninguém tocar em Já vou.')
t('Deixar o som e a tela prontos', 'g12-som.png', [
  '<b>Testar som</b>: toque uma vez ao começar o turno. No iPhone isso libera o som do painel.',
  '<b>Tela sempre ligada</b>: o celular não apaga a tela enquanto o painel estiver aberto.',
], intro='Fica no fim da tela de Comandas.', atencao='iPhone não vibra pela internet, só toca o som. Deixe o celular fora do silencioso.')

# ------------------------------------------------------------------
cap('Caixa', 'Abrir o caixa, receber contas, sangria, impressora e fechamento do dia.')
t('Abrir o caixa', 'x11-abrir-caixa.png', [
  'Conte o dinheiro da gaveta e digite o <b>troco inicial</b>.',
  'Toque em <b>Abrir caixa</b>.',
], intro='Com o caixa fechado, a tela Caixa mostra este quadro. Sem abrir o caixa não dá para receber.')
t('A tela do caixa', 'x01-caixa.png', [
  'Quem abriu, a que horas, quanto já vendeu e quantas contas fechou.',
  'Mesas que <b>pediram a conta</b> aparecem primeiro, em amarelo.',
  'As outras mesas com pedido. Toque numa mesa para receber.',
  '<b>Mais opções do caixa</b>: sangria e suprimento.',
  '<b>Impressora térmica</b>: configurar a impressora.',
  '<b>Fechamento do dia</b>.',
], lado=True)
t('A conta da mesa', 'x04-conta.png', [
  'O <b>recibo</b> com todos os itens enviados.',
  '<b>Imprimir conta na térmica</b>: sai o papel para o cliente conferir.',
  '<b>Ver como sai no papel</b>: mostra na tela antes de imprimir.',
], lado=True)
t('Serviço, desconto e dividir', 'x05-ajustes.png', [
  '<b>10% de serviço</b>: liga e desliga.',
  '<b>Desconto</b>: digite o valor.',
  'Escolha se o desconto é em <b>R$</b> ou em <b>%</b>.',
  '<b>Dividir a conta</b>: − e + mudam o número de pessoas e mostram quanto dá para cada uma.',
])
t('Receber o pagamento', 'x06-pagamento.png', [
  '<b>Valor a receber agora</b>. Deixe vazio para cobrar tudo o que falta.',
  'Atalhos: <b>O que falta</b>, <b>1 pessoa</b>, <b>R$ 50</b>, <b>R$ 100</b>.',
  'Toque na forma: <b>Dinheiro</b>, <b>Pix</b>, <b>Débito</b> ou <b>Crédito</b>.',
  '<b>Falta receber</b> mostra o que ainda falta.',
], intro='Dá para dividir em várias formas: por exemplo, uma parte no Pix e o resto em dinheiro.', lado=True)
t('Confirmar e ver o troco', 'x06b-confirma.png', [
  'O painel pergunta antes de registrar cada pagamento e já mostra o troco. Toque em <b>Sim, receber</b>.',
], lado=True)
t('Fechar a conta', 'x07-troco.png', [
  'Com <b>Tudo pago</b>, toque em <b>Fechar conta</b>.',
], intro='Cada pagamento aparece na lista com o botão Tirar, caso tenha errado.', lado=True)
t('Confirmar o fechamento', 'x07b-certeza.png', [
  'Toque em <b>Sim, fechar conta</b>. A venda entra no caixa e a mesa fica livre.',
], atencao='Conta fechada não reabre. Confira os pagamentos antes.', lado=True)
t('Conta fechada', 'x08-fechou.png', [], intro='O caixa mostra a última venda: mesa, total, troco e formas de pagamento.')
t('Sangria e suprimento', 'x02-sangria.png', [
  '<b>Sangria (tirar)</b> ou <b>Suprimento (pôr)</b> dinheiro na gaveta.',
  '<b>Valor</b>.',
  '<b>Motivo</b>: cofre, gelo, trocado do banco...',
  'Toque em <b>Lançar</b>. A lista mostra hora, motivo e quem lançou.',
], intro='Abra <b>Mais opções do caixa</b>.', lado=True)
t('Impressora térmica', 'x03-impressora.png', [], intro='Os pedidos saem em papel separado: <b>BAR</b> (bebidas) e <b>COZINHA</b> (porções e espetos). A impressão funciona pelo programa <b>QZ Tray</b>, instalado no computador onde a impressora está ligada.', lado=True,
 obs='''<ol class="passos simples"><li>Instale a impressora no Windows e o QZ Tray (qz.io/download). Deixe o QZ Tray aberto.</li><li>No painel, vá em <b>Caixa → Impressora térmica</b>.</li><li>Marque <b>Este computador imprime os pedidos</b>. Se o QZ Tray perguntar, clique em <b>Allow</b>.</li><li>Toque em <b>Procurar impressoras</b> e escolha a do bar e a da cozinha (pode ser a mesma).</li><li>Escolha o papel (80 mm ou 58 mm) e toque em <b>Imprimir teste</b>.</li><li>Se os acentos saírem errados, troque <b>Acentos</b> para CP850 ou “Sem acento”.</li></ol>''',
 atencao='Ligue a impressão em <b>um computador só</b>. Em dois, cada pedido sai duas vezes.')
t('Fechamento do dia', 'x09-fechamento.png', [
  'Aviso das mesas ainda abertas. Elas <b>não entram</b> no fechamento.',
  'O resumo: recebido por forma, total vendido, ticket médio, serviço, descontos, dinheiro esperado na gaveta, sangrias, mais vendidos e vendas por garçom.',
], intro='Em Caixa, toque em <b>Fechamento do dia</b>.', lado=True,
 dica='Para imprimir o resumo, use “Imprimir” do navegador. Só o recibo sai no papel.')
t('Encerrar o dia', 'x10-encerrar.png', [
  'Toque em <b>Encerrar o dia</b> e depois em <b>Sim, encerrar</b>.',
], intro='Faça só no fim da noite, depois de fechar todas as contas e contar a gaveta.',
 atencao='Encerrar fecha o caixa e zera as vendas de hoje na tela. O resumo fica guardado no Financeiro.')

# ------------------------------------------------------------------
cap('Financeiro', 'Só o dono (ou quem ele liberar). Quanto entra, quanto sai, quanto sobra.')
t('Resumo do mês', 'f01-resumo.png', [
  '<b>Partes do financeiro</b>: Resumo, A pagar, A receber, Fluxo, Contas, DRE, Equipe, Estoque e Relatórios.',
  '<b>Mês</b>: as setas ‹ › mudam o mês.',
  '<b>Números do mês</b>: faturamento, despesas, lucro e ticket médio, comparados com o mês passado.',
  '<b>Vendas por dia</b>. Embaixo vem a lista do que mais vendeu.',
], lado=True)
t('Contas a pagar', 'f02-pagar.png', [
  'Total a vencer, vencidas e pagas no mês.',
  'Filtros: Todas, A vencer, Vencidas, Pagas.',
  'Filtro por categoria (aluguel, energia, bebidas...).',
  'Cada conta: nome, vencimento, categoria e valor. Vencida fica marcada em vermelho.',
  '<b>Marcar como paga</b>.',
], lado=True, dica='No fim da lista, <b>+ Nova conta a pagar</b> cria uma conta. Contas como aluguel e luz podem ser marcadas para repetir todo mês.')
t('Marcar uma conta como paga', 'f03-marcar-paga.png', [
  '<b>Saiu de qual conta?</b> Caixa (dinheiro) ou Banco / Pix.',
  '<b>Pago em</b>: a data.',
  'Toque em <b>Confirmar pagamento</b>.',
], dica='Errou? A conta paga mostra <b>Desfazer pagamento</b>.')
t('A receber das maquininhas', 'f05-receber.png', [
  'Quanto ainda vai cair das maquininhas e quanto foi de taxa no mês.',
  '<b>Taxas e prazos</b>: a taxa de cada forma (dinheiro, Pix, débito, crédito).',
  '<b>Vai cair</b>: dia a dia, o valor bruto, a taxa e o líquido.',
], lado=True)
t('Fluxo de caixa', 'f06-fluxo.png', [
  'Saldo no início do mês, entradas, saídas e saldo no fim.',
  '<b>Dia a dia</b>: o que entrou, saiu e o saldo de cada dia.',
], lado=True)
t('Contas (onde está o dinheiro)', 'f07-contas.png', [
  'Saldo do <b>Caixa</b> (gaveta e cofre), do <b>Banco / Pix</b> e da <b>Maquininha</b> (a cair).',
  'Total disponível agora e com a maquininha.',
  '<b>Saldo inicial</b>: preencha uma vez, com quanto tinha em cada conta quando começou a usar o painel.',
], lado=True)
t('DRE do mês', 'f08-dre.png', [
  '<b>Receita bruta</b> e as taxas de cartão.',
  '<b>Lucro bruto</b>: receita menos o custo do que foi vendido (vem do custo de cada item do Cardápio).',
  '<b>Resultado</b> do mês e a margem, depois de todas as despesas.',
], lado=True, dica='Item sem custo no cardápio conta 35% do preço. Para um DRE mais certo, preencha o custo dos itens.')
t('Acerto da equipe', 'f09-acerto.png', [
  'Período: Hoje, 7 dias ou Este mês.',
  '<b>Diária</b> de cada garçom. O acerto soma diárias e os 10% de serviço das contas dele.',
  '<b>Lançar em contas a pagar</b>: cria o pagamento da equipe no financeiro.',
], lado=True)
t('Estoque de bebidas', 'f10-estoque.png', [
  'Aviso das bebidas que estão <b>acabando</b> (abaixo do mínimo).',
  '<b>− e +</b>: acerta a contagem na mão. O estoque já baixa sozinho quando o garçom envia o pedido.',
  'Entrada de compra (próxima tarefa).',
], lado=True)
t('Lançar uma compra no estoque', 'f12-estoque-entrada.png', [
  '<b>Bebida</b> que chegou (ou “+ Outra bebida...”).',
  '<b>Quantidade</b> em unidades.',
  '<b>Custo total</b> da compra.',
  '<b>Criar conta a pagar</b>: liga para lançar a conta do fornecedor, com vencimento.',
  'Toque em <b>Lançar entrada</b>.',
])
t('Relatórios', 'f11-relatorios.png', [
  'Atalhos: Hoje, 7 dias, Este mês, Mês passado.',
  'Ou escolha as datas <b>De</b> e <b>Até</b>.',
  '<b>Copiar</b>: copia a tabela para colar no WhatsApp ou numa planilha.',
], intro='Vendas por dia, itens que mais e menos venderam, formas de pagamento e vendas por garçom.', lado=True)

# ------------------------------------------------------------------
cap('Equipe e acessos', 'Convidar pessoas, liberar o que cada uma pode fazer e ver o histórico.')
t('Convidar alguém', 'e02-convidar.png', [
  '<b>E-mail</b> da pessoa.',
  '<b>Apelido</b> (opcional). Ela coloca o nome completo no cadastro.',
  'Toque em <b>Gerar link de convite</b>.',
], intro='Fica na aba <b>Equipe</b>, em Acessos ao painel.')
t('Mandar o convite', 'e03-link.png', [
  '<b>Mandar no WhatsApp</b>: abre o WhatsApp com a mensagem e o link prontos.',
  '<b>Copiar link</b>: para mandar por outro lugar.',
], atencao='O link só funciona uma vez e é só daquela pessoa. Quem abrir entra <b>sem acesso a nada</b> até você liberar.')
bloco('''<div class="tarefa"><h3 class="h-tar">O que a pessoa vê ao abrir o convite</h3>
<div class="par-cel"><figure><img src="imgj/p-cadastro.jpg"><figcaption>Ela completa o cadastro: nome, nascimento, celular e senha (8 letras ou mais, com maiúscula, minúscula e número).</figcaption></figure>
<figure><img src="imgj/p-aguardando.jpg"><figcaption>Depois fica em “Aguardando liberação” até o dono liberar. A tela abre o painel sozinha quando for liberada.</figcaption></figure></div></div>''')
t('A lista de acessos', 'e01-acessos.png', [
  'Cada pessoa com e-mail, celular e o que pode fazer. <b>Liberar</b> aparece em quem ainda está aguardando.',
  '<b>Permissões</b>: abre o quadro do que a pessoa pode ver e alterar.',
  '<b>Link de senha</b>: gera um link para a pessoa criar senha nova (quando esquece).',
  '<b>Bloquear</b>: tira o acesso na hora. Dá para desbloquear depois.',
], lado=True)
t('Liberar permissões', 'e04-permissoes.png', [
  '<b>Prontos</b>: Nada, Garçom, Caixa ou Tudo. Já marca tudo de uma vez.',
  'Ou ajuste cada parte: <b>Nenhum</b>, <b>Só ver</b> ou <b>Alterar</b>.',
  '<b>É dono</b>: vê e altera tudo e libera acessos. Use com cuidado.',
  'Toque em <b>Salvar permissões</b>.',
], lado=True)
t('Garçons e caixas do turno', 'e06-equipe-lista.png', [
  'Nomes que aparecem para escolher o garçom da mesa e o caixa.',
  'Para incluir alguém, escreva o <b>Nome</b>...',
  '...escolha <b>Garçom</b> ou <b>Caixa</b>...',
  '...e toque em <b>+ Adicionar</b>.',
  '<b>Vendas de hoje</b> por garçom: o que já foi pago e o que está em mesa aberta.',
], lado=True)
t('Histórico: quem fez o quê', 'e07-historico.png', [
  '<b>Dia</b>.',
  '<b>Pessoa</b>.',
  '<b>Parte</b> do painel (caixa, mesas, cardápio...).',
  'A lista, do mais novo para o mais antigo. O próprio banco anota e ninguém consegue apagar. Fica guardado 90 dias.',
])
t('Segurança do seu login', 'e05-sair-todos.png', [
  '<b>Sair de todos os aparelhos</b>: use se perdeu o celular ou alguém viu sua senha. Toque duas vezes para confirmar.',
])

# ------------------------------------------------------------------
cap('Rotina da noite e dúvidas', 'Uma página para deixar perto do caixa.')
bloco('''
<div class="rotina">
 <div class="fase"><h4><span>1</span>Antes de abrir</h4><ul>
  <li>Conferir a placa <b>ABERTO</b> no Início.</li>
  <li>Marcar o que está <b>esgotado</b> no Cardápio e salvar.</li>
  <li>Ligar o <b>aviso do dia</b> se tiver show ou promoção.</li>
  <li><b>Abrir o caixa</b> com o troco contado.</li>
  <li>Computador do caixa: painel aberto e <b>QZ Tray</b> ligado (impressora).</li>
  <li>Garçons: entrar no painel, tocar <b>Testar som</b> e ligar <b>Tela sempre ligada</b>.</li>
 </ul></div>
 <div class="fase"><h4><span>2</span>Durante a noite</h4><ul>
  <li>Lançar na mesa e <b>enviar com 2 toques</b>.</li>
  <li>Combo de espeto: escolher o <b>sabor</b>.</li>
  <li>Chamado pelo QR: tocar em <b>Já vou</b>.</li>
  <li>Cliente quer pagar: <b>Pedir conta</b>.</li>
  <li>Caixa: receber, conferir o troco e <b>Fechar conta</b>.</li>
  <li>Tirou dinheiro da gaveta? Lançar <b>sangria</b>.</li>
 </ul></div>
 <div class="fase"><h4><span>3</span>Ao fechar</h4><ul>
  <li>Fechar todas as contas (nenhuma mesa aberta).</li>
  <li>Abrir <b>Fechamento do dia</b> e contar a gaveta.</li>
  <li>Conferir com “Esperado na gaveta”.</li>
  <li>Tocar em <b>Encerrar o dia</b>.</li>
  <li>Virar a placa para <b>FECHADO</b> (se ainda estiver no horário).</li>
  <li>Desmarcar os esgotados para o dia seguinte.</li>
 </ul></div>
</div>
''')
bloco('''
<div style="break-inside:avoid"><h3 class="h-sec">Deu problema?</h3>
<table class="tab faq">
<thead><tr><th>O que aconteceu</th><th>O que fazer</th></tr></thead>
<tbody>
<tr><td>O botão Enviar pedido não envia</td><td>São 2 toques: o primeiro deixa a barra vermelha, o segundo envia. Se aparecer aviso, falta o sabor do espeto, o item está esgotado ou sem preço.</td></tr>
<tr><td>Mudei o preço e o site não mudou</td><td>Faltou tocar em <b>Salvar</b>. A barra de baixo diz “Tudo salvo” quando deu certo. No site, atualize a página.</td></tr>
<tr><td>Fiquei sem internet</td><td>O painel guarda o que você lançou e envia sozinho quando a internet voltar. Não feche o navegador até aparecer “Tudo salvo”.</td></tr>
<tr><td>O pedido não saiu na impressora</td><td>Veja se o computador do caixa está ligado, com o painel aberto e o QZ Tray rodando. Use <b>Imprimir pedido de novo</b> na mesa.</td></tr>
<tr><td>O chamado da mesa não tocou</td><td>No celular, toque em <b>Testar som</b> e tire do silencioso. Deixe o painel aberto na tela.</td></tr>
<tr><td>Uma mesa ficou fora do fechamento</td><td>Mesa com pedido e sem conta fechada não entra. Feche a conta antes de encerrar o dia.</td></tr>
<tr><td>Funcionário esqueceu a senha</td><td>Equipe → pessoa → <b>Link de senha</b>, e mande no WhatsApp.</td></tr>
<tr><td>Funcionário saiu do bar</td><td>Equipe → pessoa → <b>Bloquear</b>. O acesso acaba na hora.</td></tr>
<tr><td>Perdi o celular</td><td>Em outro aparelho, entre no painel e use <b>Sair de todos os aparelhos</b>.</td></tr>
<tr><td>QR Code de uma mesa sumiu ou foi copiado</td><td>Mesas → <b>Trocar código</b> daquela mesa e imprima o novo.</td></tr>
</tbody></table></div>
''')
