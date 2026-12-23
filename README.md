# Tríade Obras

Protótipo funcional de alta fidelidade para gestão de obras, orçamento técnico e planejamento financeiro familiar separado.

## Como abrir

O protótipo é estático. Abra `index.html` em um navegador ou publique os arquivos em qualquer hospedagem estática.

## Logins de demonstração

| Perfil | E-mail | Senha | Acesso |
| --- | --- | --- | --- |
| Cleber Martins | `cleber@triadeobras.com` | `123456` | Todos os módulos profissionais, calculadora de obra e área pessoal do casal. |
| Amanda Martins | `amanda@triadeobras.com` | `123456` | Somente o planejamento financeiro da família. Não recebe menu, dados ou relatórios de obras. |

## Visual

Interface premium futurista: azul-petróleo profundo, ciano elétrico e vermelho da marca, superfícies em vidro com luz controlada, anéis de progresso, gráficos vivos, centro de comando no painel, saldo previsto em destaque no planejamento da família e barra de navegação inferior no celular. Ícones SVG próprios, sem emojis e sem dependência externa (funciona offline como PWA).

## Funcionalidades demonstráveis

- Painel com obras, orçado, gasto, saldo e alertas.
- Agenda inteligente de obras: visitas, entregas, medições, vencimentos, alerta de conflito de horário e conclusão de evento.
- Cadastro demonstrativo de obra, orçamento e compra profissional.
- Calculadora de orçamento de engenharia: quantidade, material, mão de obra, equipamento/frete, outros custos, indiretos, impostos e margem.
- Relatórios com gráficos de categoria, evolução mensal e orçamento versus gasto por obra.
- Exportação detalhada de despesas e resumo financeiro em CSV compatível com Microsoft Excel.
- Planejamento financeiro da família separado do profissional: receitas por fonte e pessoa (previstas e recebidas), compromissos recorrentes mensais com categorias pré-cadastradas (dízimo/ofertas, água, energia, aluguel, mercado, metas/investimento, combustível, convênios, lazer, farmácia, reserva de emergência), valor do mês editável e marcação de pago.
- Saldo previsto do mês em destaque, com alerta quando os compromissos superam as receitas previstas; previsto × realizado por categoria e visão resumida dos 12 meses do ano.
- Mês/ano reais e navegáveis, meta mensal editável, percentuais de orçamento editáveis (essenciais/igreja/reserva/metas/lazer/outras, como sugestão adaptável) e editar/excluir lançamentos pessoais com confirmação.
- Reserva de emergência (meta de meses das despesas essenciais, progresso e previsão), metas com aporte mensal calculado, dívidas ordenadas pelos juros e despesas periódicas provisionadas mês a mês (IPVA, IPTU, seguros).
- Dados já salvos no navegador são migrados sem apagar lançamentos existentes; texto digitado pelo usuário é escapado antes de entrar na tela.
- Menu e controle de interface por perfil: Amanda nunca vê módulos profissionais.
- Persistência local no navegador via `localStorage`, adequada apenas à demonstração.

## Lançamento por voz

Toque no botão flutuante **Falar lançamento** (ou nos atalhos no painel, no planejamento da família e no registro de compra) e fale em português. O sistema interpreta a frase, preenche os campos e mostra uma **tela de confirmação editável** — nada é salvo sem confirmar.

Na tela de confirmação, o sistema volta a ouvir automaticamente por um comando curto, sem precisar rolar a tela e tocar no botão:

- **"Confirma"** (ou "confirmar", "salva", "pode salvar", "tá certo", "isso", "ok", "sim") — salva e fecha.
- **"Cancela"** (ou "descarta", "não salva", "apaga isso") — fecha sem salvar.
- **"Fala de novo"** (ou "corrige", "tá errado", "de novo") — volta a ouvir um novo lançamento.

Proteções contra salvamento acidental: só frase curta que seja o comando (frase longa contendo "confirma" no meio não salva), o sistema mostra o que ouviu antes de executar, a escuta tem janela de 15 segundos com botão para ouvir de novo e tocar em qualquer campo pausa a escuta para editar manualmente. Os botões continuam funcionando para quem preferir tocar. Não há resumo falado automático de propósito: atrasaria o "confirma" e o microfone poderia ouvir a própria voz do sistema.

Exemplos que funcionam:

- "Gastei 480 de porcelanato na obra da família Nunes, paguei no Pix" (despesa da obra)
- "Diária do pedreiro 580 reais na reforma da sala comercial, dinheiro" (mão de obra)
- "Recebi 3.500 de comissão hoje" / "Salário 4.200 caiu" (receita da família)
- "Mercado 620 no cartão" / "Gastei 180 de combustível" (gasto da família)
- "Aluguel 1.200 todo dia 10" / "Dízimo 670 todo mês" (compromisso recorrente)
- Valores por extenso também: "quinhentos reais", "mil e duzentos", "480 reais e 50 centavos"

Requisitos: Chrome no Android ou Safari atualizado no iPhone, internet ativa e permissão de microfone liberada para o site. Em navegador sem reconhecimento de voz, o mesmo fluxo aceita a frase digitada. O perfil da Amanda só lança por voz na área da família.

Se a escuta automática do comando não for liberada no aparelho, a tela de confirmação mostra no topo um botão grande **"Tocar e falar confirma"** — um toque e falar o comando, sem precisar rolar a tela até os botões manuais. Erros transitórios do microfone (comuns ao encadear duas escutas no Android) reiniciam a escuta automaticamente dentro da janela de 15 segundos.

## Modo Direção (v11, endurecido para iPhone na v12)

Pensado para quem anda muito na rua/de carro e não quer parar para digitar — por exemplo, ao ver uma notinha fiscal perdida no carro. Toque em **Modo direção** (botão acima do "Falar lançamento"): abre uma tela gigante e minimalista, com um orbe de microfone enorme, texto mínimo e a tela mantida acesa (Wake Lock, quando o navegador permite).

Um toque no orbe e o resto é conversa falada, em ciclo:

1. O sistema fala **"Pode falar o lançamento"** e ouve (ex.: "Gastei 480 de porcelanato na obra, paguei no Pix").
2. O sistema fala o resumo curto — "Porcelanato, 480 reais, obra Residência Família Nunes, Pix. Confirma?" — e ouve **"confirma"**, **"cancela"** ou **"fala de novo"**.
3. Ao salvar, fala **"Salvo. Quer lançar outro?"** — responda **"outro"** para repetir o ciclo ou **"encerrar"** para sair. Também dá para sair pelo botão grande na tela.

Trava anti-eco: a escuta só começa depois que a fala do sistema termina, para o microfone nunca ouvir a própria voz do sistema e disparar comando. Se não entender, o sistema pede para falar de novo algumas vezes antes de desistir sem salvar nada. As proteções contra salvamento acidental são as mesmas da confirmação por voz (só comando curto). O perfil da Amanda usa o modo direção só com lançamentos da família.

Segurança e limites honestos: use com o celular no suporte, olhos na rua; se precisar olhar ou tocar, pare o carro. O navegador exige o app aberto na tela — o modo direção **não funciona com a tela bloqueada nem em segundo plano** — e precisa de internet e microfone liberado (Chrome no Android ou Safari atualizado no iPhone). Em local muito barulhento, o reconhecimento pode errar; é para isso que existe o resumo falado antes de salvar.

## Demo IA: ler nota com IA (v13, aviso de foto própria na v14)

Botão **Ler nota com IA** no painel, em Despesas e no Planejamento da família. O fluxo demonstra como a leitura automática vai funcionar:

1. Escolher uma nota de exemplo (material de obra, cupom de mercado ou nota do posto) — ou fotografar/escolher uma foto própria.
2. Nas notas de exemplo, a animação de leitura varre a nota e destaca fornecedor, data/pagamento, itens e total, com etapas e progresso (dá para pular). **Foto própria não passa por essa animação** (v14): vai direto para a conferência manual com um banner grande no topo — "Foto recebida. Nesta demonstração, a leitura automática funciona nas notas de exemplo; foto própria ainda não é lida — complete os campos ou use uma nota de exemplo. Na versão com IA conectada, qualquer nota é lida automaticamente." — com preview da foto, campos vazios editáveis e botão "Usar nota de exemplo".
3. Tela de conferência com tudo preenchido e editável: fornecedor, data, descrição, itens (quantidade × valor unitário), total, pagamento, categoria sugerida e destino (obra selecionável para o Cleber; família travado para a Amanda). Mostra a confiança da leitura, valida se a soma dos itens confere com o total (e avisa a diferença ao editar) e alerta possível duplicidade (mesmo fornecedor, valor e data já lançados).
4. Confirmar salva de verdade: despesa na obra escolhida (atualizando gasto/progresso) ou gasto no planejamento da família. Nada é salvo sem confirmação.

**Limite honesto:** é uma demonstração simulada — a leitura automática funciona nas notas de exemplo embutidas, cuja extração é conhecida. Com foto própria, nada é lido nem reconhecido (o sistema não afirma o que há na foto): o banner avisa isso na tela, a imagem aparece como preview e os campos são completados manualmente; o sistema não inventa valores. A leitura real de qualquer foto exige IA conectada via backend (a chave da IA nunca fica no site público) e entra junto com login real/sincronização. A tela traz o selo "Demonstração".

## Layout mobile (v10)

Correção do layout que estourava a tela no celular: o gráfico de 12 meses forçava a página da família a 548px em qualquer aparelho (colunas com largura mínima do conteúdo), as tabelas de 560–700px e o calendário da agenda exigiam arrastar para o lado. Agora os gráficos encolhem de verdade, as tabelas viram cartões empilhados no celular, os dias da agenda empilham, as abas da obra cabem inteiras e nenhum elemento essencial fica fora da tela nas larguras de 320 a 430px (auditoria automatizada de overflow em todas as telas).

## Atualizações e versão

A versão em uso aparece no rodapé da tela de login e junto da marca no topo do menu (ex.: **Tríade Obras · v14**) — é assim que se confere se a atualização chegou ao aparelho.

O service worker busca os arquivos principais (página, `app.js`, `styles.css`) primeiro na rede e só usa a cópia guardada quando está offline. Ao abrir o app, voltar para ele ou recuperar a internet, ele verifica se há versão nova; quando ela assume, a página recarrega uma única vez sozinha. Se houver um lançamento aberto na tela, nada é interrompido: aparece o aviso **"Nova versão disponível"** e a atualização entra ao tocar nele. Os dados salvos no aparelho não são apagados na atualização.

## Limites deste protótipo

Login, permissões e persistência são simulados no navegador: os dados ficam no `localStorage` de cada aparelho, sem sincronização entre os celulares do casal e sem backend. A versão real deve usar backend, banco de dados, autenticação segura e regras de autorização no servidor para impedir acesso indevido mesmo por URL direta.

## Marca

A marca fictícia **Tríade Obras** e seu monograma foram desenhados de forma original. A paleta usa vermelho, preto/grafite e branco como referência abstrata, sem reproduzir escudos ou ativos oficiais de clubes.

## Uso no iPhone (v12)

No iPhone, todo navegador usa o Safari/WebKit por baixo — inclusive o Chrome. O reconhecimento de voz usa o **ditado da Apple** e a fala do sistema usa as vozes do aparelho. Passo a passo para o Cleber testar a voz e o Modo Direção:

1. Abra o Tríade Obras na **aba do Safari** (não no Chrome) e entre com seu acesso.
2. Toque em **Falar lançamento** ou **Modo direção** e **permita o microfone** quando o Safari pedir.
3. Confira o ditado ligado: **Ajustes > Geral > Teclado > Ativar Ditado**, com o **iOS atualizado** e internet ativa.
4. No Modo Direção, toque uma vez no orbe gigante e o resto é falado: lançamento, resumo, "confirma", "outro" ou "encerrar".
5. Se o app aberto pelo **ícone da tela inicial não ouvir** (falha conhecida do iOS em PWA instalado), use a **aba do Safari** — é o caminho garantido. O sistema detecta o travamento, tenta de novo sozinho e mostra essa orientação na tela, sem travar.

Defesas da v12 para o iOS: a fala do sistema é "acordada" no primeiro toque, a voz em português é escolhida assim que o iPhone entrega a lista de vozes, escuta travada em silêncio é detectada por watchdog e reiniciada, erros de microfone/ditado mostram orientação em português e o layout respeita notch e home indicator (safe areas).

Limites no iPhone: o app precisa estar aberto na tela (não ouve com a tela bloqueada), a tela acesa no Modo Direção depende do iOS 16.4 ou mais novo e em ambiente muito barulhento o ditado pode errar — por isso o resumo é falado antes de salvar.

- O projeto é uma PWA: no Safari, use **Compartilhar → Adicionar à Tela de Início** para criar o ícone da Tríade Obras.
- A agenda permite baixar compromissos em `.ics` para adicionar ao Calendário do iPhone e abrir a rota da obra no Apple Maps.
- O lançamento de compra permite fotografar um comprovante diretamente pela câmera do iPhone. Na demonstração, o arquivo fica salvo no navegador.
- A exportação de relatórios usa planilhas XML formatadas e compatíveis com Microsoft Excel, com cabeçalho, largura de colunas e identidade visual.

## Identidade visual

Design system próprio em grafite e vermelho contido sobre neutros quentes, iconografia SVG de traço fino (sem emojis), tipografia do sistema e layout responsivo pensado primeiro para o celular. Sem dependências externas: funciona offline como PWA.
