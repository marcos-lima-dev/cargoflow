<div align="center">

![CargoFlow — Cada serviço no caminho certo](assets/cargoflow-banner.png)
# 🚚 CargoFlow

### Cada serviço no caminho certo.

**Gestão e acompanhamento de serviços de transporte.**

Uma aplicação desenvolvida para organizar operações,
acompanhar serviços e proporcionar uma visão clara
da situação operacional de uma transportadora.

<br>

![Status](https://img.shields.io/badge/status-mvp%20em%20fechamento-orange?style=for-the-badge)
![Projeto](https://img.shields.io/badge/projeto-estudo%20e%20desenvolvimento-blue?style=for-the-badge)

</div>

---

## 📦 Sobre o projeto

O **CargoFlow** é uma aplicação web de gestão de serviços
de transporte, concebida para ajudar uma transportadora
a organizar suas operações e acompanhar o andamento
dos serviços realizados.

A proposta é oferecer uma visão centralizada da operação,
permitindo que os responsáveis consultem informações,
identifiquem situações que necessitam de atenção e
acompanhem cada serviço ao longo de sua execução.

Mais do que registrar transportes, queremos tornar
a situação operacional de cada serviço clara e acessível.

## 🎯 Nossa missão

Desenvolver uma ferramenta simples e eficiente para
registrar serviços de transporte, controlar sua execução
e demonstrar claramente a situação de cada serviço.

## 💡 O que queremos resolver?

Em uma operação de transporte, não basta saber quais
serviços foram contratados. É necessário saber:

- Quais serviços estão registrados?
- Quais ainda precisam ser executados?
- Quais estão em andamento?
- Quais foram concluídos?
- Existem atrasos ou ocorrências?
- Quais serviços precisam de atenção?

O CargoFlow nasce para organizar essas informações
e facilitar o acompanhamento da operação.

## 🚛 Escopo inicial

A primeira versão será direcionada ao controle
operacional interno da transportadora.

| Área | Objetivo |
|---|---|
| Serviços | Registrar e consultar serviços de transporte |
| Situação | Acompanhar o andamento dos serviços |
| Operação | Atualizar informações e etapas da execução |
| Ocorrências | Identificar situações que exigem atenção |
| Dashboard | Apresentar uma visão geral da operação |

## 🔄 Fluxo operacional

O fluxo principal de um serviço de transporte contempla:

```text
SOLICITADO
    ↓
REGISTRADO
    ↓
PLANEJADO
    ↓
EM EXECUÇÃO
    ↓
CONCLUÍDO
```

O cancelamento é tratado como uma situação excepcional do ciclo operacional.

A necessidade de atenção é independente do status. Um serviço pode estar em execução e, ao mesmo tempo, precisar de atenção.

## 🛣️ Organização dos serviços e paradas

Um serviço pode ter uma operação simples, com origem e destino, ou uma operação com várias paradas intermediárias.

Cada parada possui uma posição definida na sequência operacional e pode representar uma coleta, uma entrega ou outra atividade.

Informações previstas para cada parada:

- Identificador único.
- Ordem na sequência do serviço.
- Tipo de atividade.
- Descrição.
- Endereço.
- Data e horário planejados.
- Data e horário efetivos da execução, quando registrados.
- Observações opcionais.

O planejamento e a execução são informações distintas: registrar uma previsão não significa que a atividade já foi realizada.

A primeira interface mantém a operação simples, sem impedir a evolução para serviços com múltiplas paradas.

## 🧭 Diretrizes do projeto

Alguns princípios orientarão o desenvolvimento:

- **Simplicidade:** resolver problemas reais sem
  complexidade desnecessária.
- **Clareza:** tornar a situação dos serviços fácil
  de compreender.
- **Organização:** manter uma estrutura de código
  consistente e sustentável.
- **Evolução:** desenvolver incrementalmente,
  validando cada etapa.
- **Experiência:** construir uma interface agradável,
  intuitiva e responsiva.

## 🗺️ Roadmap

### Etapas concluídas

- [x] Definição da missão, dos objetivos e do escopo inicial.
- [x] Criação do repositório e identidade visual do projeto.
- [x] Definição da stack e preparação do ambiente.
- [x] Construção do painel operacional integrado aos dados.
- [x] Modelagem dos serviços e das múltiplas paradas.
- [x] Cadastro e persistência de serviços com PostgreSQL e Prisma.
- [x] Listagem, filtros e detalhes individuais dos serviços.
- [x] Atualização de status e cancelamento com registro de motivo.
- [x] Registro e resolução de ocorrências vinculadas aos serviços.
- [x] Indicadores de atenção derivados das ocorrências pendentes.
- [x] Registro da execução individual das paradas.
- [x] Alerta sobre paradas pendentes durante a conclusão do serviço.
- [x] Testes automatizados das regras de domínio implementadas.

### Fechamento do MVP

- [ ] Revisar a coerência do fluxo operacional completo.
- [ ] Conferir e concluir as instruções de configuração e execução.
- [ ] Preparar a aplicação para implantação em ambiente de produção.

## 🛠️ Tecnologias

Stack tecnológica definida para o projeto:

| Tecnologia | Finalidade |
|---|---|
| Next.js | Framework da aplicação |
| React | Construção da interface |
| TypeScript | Tipagem e segurança do código |
| Tailwind CSS | Estilização da interface |
| PostgreSQL | Banco de dados |
| Prisma ORM | Acesso e modelagem dos dados |

**Observação:** PostgreSQL e Prisma já estão integrados à aplicação e são utilizados na persistência dos dados.

## 🧪 Testes e validação

O CargoFlow utiliza testes automatizados e verificações técnicas para reduzir regressões.

### Testes automatizados

Utilizamos **Vitest** para testar regras de negócio independentes da interface.

Atualmente, os 12 testes contemplam:

- Validação dos tipos de ocorrência.
- Normalização e validação das descrições.
- Identificação de serviços com ocorrências pendentes.
- Cenários com ocorrências resolvidas e pendentes.

Executar os testes uma única vez:

    npm test

Executar em modo de observação:

    npm run test:watch

### Verificações técnicas

| Comando | Finalidade |
|---|---|
| `npm run lint` | Identificar problemas de qualidade do código. |
| `npm run build` | Verificar a compilação para produção. |
| `npx prisma validate` | Validar o schema do Prisma. |
| `npx prisma migrate status` | Verificar o estado das migrações. |

A verificação das migrações depende de uma conexão disponível com o PostgreSQL.

### Processo de validação

As alterações relevantes devem passar pelas verificações aplicáveis antes de serem registradas no Git.

O processo inclui executar os testes, verificar o código, validar a compilação e conferir as alterações preparadas para o commit.

**Cobertura atual:** os testes automatizados concentram-se nas regras de domínio das ocorrências. Testes de interface, navegação e integração automatizada com o banco de dados ainda não foram implementados.

## 📌 Status

O CargoFlow já possui:

- Painel operacional integrado aos dados persistidos.
- Cadastro e consulta de serviços de transporte.
- Listagem com filtros e detalhes individuais.
- Atualização do ciclo de status e cancelamento com motivo.
- Persistência de dados com PostgreSQL e Prisma.
- Serviços organizados em múltiplas paradas.
- Registro e histórico de ocorrências operacionais.
- Identificação automática de serviços com ocorrências pendentes.
- Registro de execução das paradas.
- Aviso sobre paradas ainda não executadas antes da conclusão.

**Estado atual:** MVP funcional em fase de fechamento. O registro de ocorrências está disponível nos detalhes de cada serviço. Uma tela geral de ocorrências e os módulos Clientes e Frota permanecem como evoluções futuras, fora do escopo funcional atual do MVP.

---

<div align="center">

**CargoFlow** 🚚

*Organização para a operação. Clareza para cada serviço.*

Desenvolvido por [Marcos Lima](https://github.com/marcos-lima-dev)

</div>
