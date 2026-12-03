# Tríade Obras

Protótipo funcional de alta fidelidade para gestão de obras, orçamento técnico e controle financeiro pessoal separado.

## Como abrir

O protótipo é estático. Abra `index.html` em um navegador ou publique os arquivos em qualquer hospedagem estática.

## Logins de demonstração

| Perfil | E-mail | Senha | Acesso |
| --- | --- | --- | --- |
| Cleber Martins | `cleber@triadeobras.com` | `123456` | Todos os módulos profissionais, calculadora de obra e área pessoal do casal. |
| Amanda Martins | `amanda@triadeobras.com` | `123456` | Somente gastos pessoais mensais. Não recebe menu, dados ou relatórios de obras. |

## Funcionalidades demonstráveis

- Painel com obras, orçado, gasto, saldo e alertas.
- Agenda inteligente de obras: visitas, entregas, medições, vencimentos, alerta de conflito de horário e conclusão de evento.
- Cadastro demonstrativo de obra, orçamento e compra profissional.
- Calculadora de orçamento de engenharia: quantidade, material, mão de obra, equipamento/frete, outros custos, indiretos, impostos e margem.
- Relatórios com gráficos de categoria, evolução mensal e orçamento versus gasto por obra.
- Exportação detalhada de despesas e resumo financeiro em CSV compatível com Microsoft Excel.
- Financeiro pessoal separado do profissional, com filtro por pessoa.
- Cadastro de gasto pessoal pelo perfil de Amanda ou Cleber.
- Menu e controle de interface por perfil: Amanda nunca vê módulos profissionais.
- Persistência local no navegador via `localStorage`, adequada apenas à demonstração.

## Limites deste protótipo

Login, permissões e persistência são simulados no navegador. A versão real deve usar backend, banco de dados, autenticação segura e regras de autorização no servidor para impedir acesso indevido mesmo por URL direta.

## Marca

A marca fictícia **Tríade Obras** e seu monograma foram desenhados de forma original. A paleta usa vermelho, preto/grafite e branco como referência abstrata, sem reproduzir escudos ou ativos oficiais de clubes.
