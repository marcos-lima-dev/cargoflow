<div align="center">

![CargoFlow — Cada serviço no caminho certo](assets/cargoflow-banner.png)
# 🚚 CargoFlow

### Cada serviço no caminho certo.

**Gestão e acompanhamento de serviços de transporte.**

Uma aplicação desenvolvida para organizar operações,
acompanhar serviços e proporcionar uma visão clara
da situação operacional de uma transportadora.

<br>

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-orange?style=for-the-badge)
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

- [x] Definição da missão e dos objetivos do CargoFlow.
- [x] Criação do repositório e identidade inicial do projeto.
- [x] Definição do escopo funcional inicial.
- [x] Escolha da stack tecnológica.
- [x] Preparação inicial do ambiente de desenvolvimento.
- [x] Construção do painel operacional inicial.
- [x] Criação do modelo de domínio dos serviços.
- [x] Estruturação de serviços com múltiplas paradas.
- [x] Separação entre status operacional e necessidade de atenção.

### Próximas etapas

- [ ] Implementar o cadastro de serviços.
- [ ] Implementar a consulta e atualização dos serviços.
- [ ] Integrar persistência com PostgreSQL e Prisma.
- [ ] Desenvolver os controles de execução operacional.
- [ ] Validar as funcionalidades da primeira versão.
- [ ] Evoluir o produto de forma incremental.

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

**Observação:** PostgreSQL e Prisma fazem parte da stack aprovada, mas ainda não foram integrados à aplicação.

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

- Repositório GitHub e identidade visual inicial.
- Ambiente de desenvolvimento com Next.js, React e TypeScript.
- Painel operacional com indicadores e serviços demonstrativos.
- Modelo de domínio para serviços de transporte.
- Estrutura de paradas ordenadas, contemplando operações simples e múltiplas paradas.
- Separação entre o andamento do serviço e a necessidade de atenção.

**Estado atual:** a aplicação está na fase inicial de desenvolvimento funcional. Os dados exibidos no painel ainda são demonstrativos. O cadastro, a persistência e os controles de execução dos serviços serão desenvolvidos nas próximas etapas.


---

<div align="center">

**CargoFlow** 🚚

*Organização para a operação. Clareza para cada serviço.*

Desenvolvido por [Marcos Lima](https://github.com/marcos-lima-dev)

</div>
