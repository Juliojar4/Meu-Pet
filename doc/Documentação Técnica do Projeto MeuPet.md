**Versão:** 1.0  
**Data de Atualização:** Janeiro de 2026  
**Equipe Técnica:** João Pedro Barros Cuba, Julio Cezar Ravacci Jara, William Silva Wey, Lucas Ferreira de Souza

---

## 📑 Índice

1. [Visão Geral do Projeto](#1-visão-geral-do-projeto)
2. [Público-Alvo e Stakeholders](#2-público-alvo-e-stakeholders)
3. [Objetivos e Justificativas](#3-objetivos-e-justificativas)
4. [Escopo do Projeto](#4-escopo-do-projeto)
5. [Restrições e Limitações](#5-restrições-e-limitações)
6. [Arquitetura e Stack Tecnológico](#6-arquitetura-e-stack-tecnológico)
7. [Requisitos Funcionais](#7-requisitos-funcionais)
8. [Requisitos Não Funcionais](#8-requisitos-não-funcionais)
9. [Estrutura de Dados](#9-estrutura-de-dados)
10. [Diretrizes de Desenvolvimento](#10-diretrizes-de-desenvolvimento)
11. [Segurança e Privacidade](#11-segurança-e-privacidade)
12. [Padrões de Código](#12-padrões-de-código)
13. [Critérios de Aceite](#13-critérios-de-aceite)
14. [Roadmap e Entregas](#14-roadmap-e-entregas)

---

## 1. Visão Geral do Projeto

### 1.1 Descrição

O **MeuPet** é uma plataforma web responsiva e intuitiva desenvolvida para tutores de animais de estimação, com o objetivo de centralizar informações de cuidado e bem-estar dos pets em um único ambiente digital seguro.

### 1.2 Problema Identificado

- Os **dados clínicos dos animais** estão **fragmentados e dispersos** em documentações físicas e sistemas não integrados
- Há uma **baixa adesão vacinal**. Apenas 60,4% dos cães estão avicnados (2021), muito abaixo da meta de 80%
- Risco de **perda de histórico clínico** ao longo da vida do animal.
- **Esquecimentos de doses e reforços** por falta de lembretes eficazes.

### 1.3 Solução Proposta

Sistema digital integrado que:

- Centraliza dados de saúde individual de cada pet
- Oferece lembretes de exames e tratamentos multicanal
- Integra-se com sistemas oficiais de registro de animais, como o RG Pet;
- Facilita comunicação tutor-veterinário
- Suporta gestão multipet

---

## 2. Público-Alvo e Stakeholders

### 2.1 Usuários Primários

- **Tutores de pets**: Proprietários de cães e gatos que necessitam organizar informações de saúde

### 2.2 Usuários Secundários

- **Veterinários**: Acesso a históricos clínicos (versões futuras)
- **Clínicas veterinárias**: Integração com sistemas próprios (versões futuras)
- **ONGs**: Gestão de animais abrigados (versões futuras)

### 2.3 Stakeholders

- **Cliente/Patrocinador**: Equipe técnica
- **Órgãos públicos**: Integração com RG Pet governamental
- **Pesquisadores**: Acesso a dados anonimizados (versões futuras)

---

## 3. Objetivos e Justificativas

### 3.1 Objetivos Principais

#### Objetivo Geral

Desenvolver um sistema digital integrado para gestão da saúde preventiva de animais domésticos, com foco no controle vacinal, reduzindo falhas de adesão e perdas de informação.

#### Objetivos Específicos

1. Mapear dificuldades de tutores e veterinários na gestão da saúde animal
2. Criar carteira vacinal e ropositório de exames digitais com histórico completo
3. Implementar sistema de notificações e lembretes inteligentes
4. Desenvolver painel para profissionais veterinários
5. Garantir segurança e privacidade (LGPD)
6. Estimular engajamento através de gamificação

### 3.2 Justificativas

#### Social

- População de pets > 100 milhões no Brasil
- Pets integrados ao núcleo familiar
- Necessidade de controle de zoonoses

#### Tecnológica

- Lacuna no mercado brasileiro para gestão integrada
- Oportunidade de modernização de processos analógicos
- Alinhamento com a abordagem "Uma Só Saúde" (One Health)

#### Acadêmica

- Aplicação prática de Engenharia de Software
- Modelagem UML completa
- Metodologias ágeis (MoSCoW, Trello)

---

## 4. Escopo do Projeto

### 4.1 Funcionalidades Principais (v1.0)

#### ✅ MUST HAVE (Implementado no MVP)

- [ ] **RF-01**: Cadastro de tutor com validação por e-mail
- [ ] **RF-02**: Sistema de login seguro
- [ ] **RF-03**: Logout com invalidação de sessão
- [ ] **RF-04**: Cadastro multipet (até 70 pets/usuário)
- [ ] **RF-05**: Consulta com filtros responsivos

#### 🔄 SHOULD HAVE (Planejado)

- [ ] **RF-06**: Envio de alertas multicanal (e-mail, push, navegador)
- [ ] **RF-09**: Integração com RG Pet do governo

#### 💡 COULD HAVE (Próximas versões)

- [ ] **RF-07**: Visualização de gráficos de saúde
- [ ] **RF-08**: Geração de relatórios em PDF
- [ ] **RF-10**: Consulta de preferências (anonimizada)

### 4.2 Características Técnicas

| Característica         | Descrição                                          |
| ---------------------- | -------------------------------------------------- |
| **Plataforma**         | Web (acesso via navegadores modernos)              |
| **Responsividade**     | Mobile-first, compatível com smartphones e tablets |
| **Capacidade Inicial** | Suporte a 10.000 usuários simultâneos              |
| **Armazenamento**      | PostgreSQL com Prisma ORM                          |
| **Hospedagem**         | Vercel (softwares livres)                          |

### 4.3 Fora do Escopo (v1.0)

❌ **Não Implementado Nesta Versão:**

- Aquisição/configuração de servidores dedicados
- Distribuição de dados para controle de zoonoses
- Comercialização de dados para indústria pet
- Módulo completo para veterinários
- Aplicativos mobile nativos (Android/iOS)

---

## 5. Restrições e Limitações

### 5.1 Restrições de Projeto

| Tipo                | Descrição                       | Valor/Requisito                  |
| ------------------- | ------------------------------- | -------------------------------- |
| **Prazo**           | Data limite de entrega          | Abril/2027                       |
| **Orçamento**       | Custo máximo de desenvolvimento | R$ 27.500,00                     |
| **Horas Estimadas** | Desenvolvimento total           | 17.300 horas                     |
| **Plataforma**      | Ambiente de execução            | Web (todos os browsers modernos) |
| **Ferramentas**     | Softwares utilizados            | Apenas livres e open-source      |
| **Versionamento**   | Repositório de código           | GitLab                           |
| **Deploy**          | Serviço de hospedagem           | Vercel                           |

### 5.2 Restrições Técnicas

#### Navegadores Suportados

- Chrome (últimas 2 versões)
- Firefox (últimas 2 versões)
- Edge (últimas 2 versões)
- Safari (últimas 2 versões)

#### Limites de Dados

- **Pets por usuário**: Máximo 70
- **Nome do pet**: Máximo 50 caracteres
- **Foto do pet**: Máximo 517KB
- **PDF de relatório**: Máximo 2MB
- **Tempo de resposta**: < 2s para ações comuns

### 5.3 Dependências Externas

- **API RG Pet** (governo federal): OAuth 2.0
- **Serviço de e-mail**: Para notificações transacionais
- **CDN**: Para armazenamento de imagens (Cloudinary/Firebase)
- **APIs de geolocalização**: Para localização de clínicas

---

## 6. Arquitetura e Stack Tecnológico

### 6.1 Arquitetura Geral

```
┌─────────────────────────────────────────────────────────────┐
│                        USUÁRIOS                             │
│          (Tutor, Veterinário, Administrador)                │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────▼──────────────┐
                │  DISPOSITIVOS            │
                │  (Web, Mobile Browser)   │
                └───────────┬──────────────┘
                            │
                ┌───────────▼──────────────┐
                │  FRONTEND                │
                │  - React + TypeScript    │
                │  - Tailwind CSS          │
                │  - Radix UI / shadcn     │
                │  - TanStack Query        │
                └───────────┬──────────────┘
                            │ API REST (HTTPS)
                ┌───────────▼──────────────┐
                │  BACKEND                 │
                │  - Node.js + Express     │
                │  - TypeScript            │
                │  - JWT Auth              │
                └───────────┬──────────────┘
                            │
                ┌───────────▼──────────────┐
                │  DATABASE                │
                │  - PostgreSQL            │
                │  - Prisma ORM            │
                └──────────────────────────┘
                            │
                ┌───────────▼──────────────┐
                │  SERVIÇOS EXTERNOS       │
                │  - RG Pet API            │
                │  - E-mail Service        │
                │  - Cloudinary/Storage    │
                │  - Maps API              │
                └──────────────────────────┘
```

### 6.2 Stack Tecnológico Detalhado

#### Frontend

```typescript
{
  "framework": "React 18+",
  "linguagem": "TypeScript 5+",
  "build": "Vite",
  "styling": "Tailwind CSS",
  "componentes": "Radix UI + shadcn/ui",
  "formulários": "React Hook Form + Zod",
  "estado": "TanStack Query",
  "roteamento": "React Router",
  "gráficos": "Recharts",
  "notificações": "Sonner"
}
```

#### Backend

```typescript
{
  "runtime": "Node.js 20+",
  "framework": "Express",
  "linguagem": "TypeScript 5+",
  "ORM": "Prisma",
  "autenticação": "JWT (jsonwebtoken)",
  "validação": "Zod",
  "segurança": "Helmet.js, CORS, bcrypt",
  "documentação": "Swagger/OpenAPI"
}
```

#### Database

```typescript
{
  "sistema": "PostgreSQL 15+",
  "ORM": "Prisma",
  "migrações": "Prisma Migrate",
  "seeds": "Prisma Studio"
}
```

#### DevOps & Tools

```typescript
{
  "versionamento": "Git (GitLab)",
  "CI/CD": "GitLab CI",
  "hospedagem": "Vercel",
  "gestão": "Trello",
  "prototipação": "Lovable",
  "qualidade": "ESLint, Prettier",
  "testes": "Vitest, Playwright"
}
```

### 6.3 Padrões Arquiteturais

#### Backend - Arquitetura em Camadas

```
src/
├── controllers/     # Controle de requisições HTTP
├── services/        # Regras de negócio
├── models/          # Interfaces e tipos
├── middlewares/     # Auth, validação, erros
├── routes/          # Definição de endpoints
├── utils/           # Funções auxiliares
└── config/          # Configurações
```

#### Frontend - Arquitetura de Componentes

```
src/
├── components/      # Componentes reutilizáveis
│   ├── auth/       # Login, Register
│   ├── pets/       # PetList, PetProfile
│   ├── health/     # VaccineTracker, etc
│   └── shared/     # Button, Modal, etc
├── pages/          # Páginas principais
├── hooks/          # Custom hooks
├── services/       # API clients
├── utils/          # Helpers
└── styles/         # CSS global
```

---

## 7. Requisitos Funcionais

### 7.1 RF-01: Cadastro de Tutor

**Prioridade:** MUST HAVE ✅  
**Status:** Implementado

#### Descrição

O sistema deve permitir que o tutor realize cadastro informando dados pessoais básicos e criando credenciais de acesso.

#### Campos Obrigatórios

- Nome completo
- E-mail (único no sistema)
- Telefone
- Senha (mínimo 8 caracteres: maiúsculas, minúsculas, números, especiais)
- Confirmação de senha
- Aceite de termos de uso e política de privacidade

#### Fluxo

1. Usuário preenche formulário
2. Sistema valida dados no frontend
3. Backend valida e criptografa senha (bcrypt)
4. Sistema envia e-mail de confirmação
5. Usuário confirma e-mail em até 30min
6. Cadastro ativado

#### Critérios de Aceite

- ✅ Validação de e-mail duplicado
- ✅ Senha criptografada com bcrypt
- ✅ E-mail de confirmação enviado
- ✅ Interface responsiva
- ✅ Tempo de resposta < 3s

---

### 7.2 RF-02: Login

**Prioridade:** MUST HAVE ✅  
**Status:** Implementado

#### Descrição

Sistema de autenticação seguro com proteção contra ataques de força bruta.

#### Campos

- E-mail
- Senha
- Opção "Lembrar-me" (opcional)

#### Fluxo

1. Usuário informa credenciais
2. Sistema verifica bloqueios por tentativas
3. Valida e-mail e senha
4. Gera token JWT com tempo de expiração
5. Retorna token ao cliente
6. Cliente armazena token (sessionStorage/localStorage)

#### Segurança

- Bloqueio após 5 tentativas falhas
- Token JWT com expiração
- Senha nunca retornada na resposta
- HTTPS obrigatório

#### Critérios de Aceite

- ✅ Autenticação em < 3s
- ✅ Proteção contra força bruta
- ✅ Sessão segura com token
- ✅ Mensagens de erro genéricas (não revelar qual campo está errado)

---

### 7.3 RF-03: Logout

**Prioridade:** MUST HAVE ✅  
**Status:** Implementado

#### Descrição

Encerramento seguro de sessão com invalidação de tokens.

#### Fluxo

1. Usuário clica em "Sair"
2. Sistema invalida token no servidor
3. Cliente remove token do storage
4. Redireciona para tela de login

#### Critérios de Aceite

- ✅ Sessão encerrada em < 1s
- ✅ Nenhum dado sensível em cache
- ✅ Suporte a múltiplas sessões

---

### 7.4 RF-04: Cadastro de Pet

**Prioridade:** MUST HAVE ✅  
**Status:** Implementado

#### Descrição

Permite ao tutor cadastrar um ou mais animais com informações clínicas e características.

#### Campos Obrigatórios

- Nome\* (máx 50 caracteres)
- Espécie\* (lista: Cão, Gato, Outro)
- Sexo\* (lista: Macho, Fêmea)
- Data de nascimento\*

#### Campos Opcionais

- Raça (lista predefinida por espécie)
- Peso (kg)
- Cor
- Foto (máx 517KB)
- Observações
- Condições clínicas

#### Regras de Negócio

- Máximo 70 pets por usuário
- Upload de foto com validação de tamanho e tipo
- Cálculo automático de idade a partir da data de nascimento

#### Critérios de Aceite

- ✅ Formulário com validação client-side e server-side
- ✅ Lista de raças dinâmica por espécie
- ✅ Upload de imagem com preview
- ✅ Responsivo em mobile e desktop

---

### 7.5 RF-05: Consulta com Filtros

**Prioridade:** SHOULD HAVE ✅  
**Status:** Implementado

#### Descrição

Sistema de busca e filtros para localizar rapidamente informações dos pets.

#### Filtros Disponíveis

- Nome do pet (busca textual)
- Espécie (dropdown)
- Tipo de vacina
- Data da consulta (range)
- Tipo de medicamento
- Status de vacinação

#### Comportamento

- Filtros aplicados em tempo real (debounce 300ms)
- Preserva filtros durante a sessão
- Reset manual de filtros
- Indicador visual de filtros ativos

#### Critérios de Aceite

- ✅ Resposta aos filtros em < 2s
- ✅ Funciona em AJAX
- ✅ Responsivo em diferentes telas
- ✅ Preservação de estado

---

### 7.6 RF-06: Envio de Alertas

**Prioridade:** SHOULD HAVE 🔄  
**Status:** Planejado

#### Descrição

Sistema automatizado de lembretes para vacinas, consultas e medicamentos.

#### Canais de Notificação

- E-mail
- Notificação na plataforma (in-app)
- Push notification do navegador

#### Regras de Disparo

- **Vacinas e consultas**: 24h de antecedência
- **Medicamentos**: Horários definidos pelo usuário
- **Personalização**: Usuário pode configurar forma e frequência

#### Critérios de Aceite

- [ ] Alertas enviados com antecedência correta
- [ ] Multicanal configurável
- [ ] Preferências personalizáveis por usuário

---

### 7.7 RF-07: Visualização de Gráficos

**Prioridade:** COULD HAVE ❌  
**Status:** Não Implementado

#### Descrição

Gráficos interativos para acompanhamento de evolução de saúde.

#### Tipos de Gráfico

- Evolução de peso (linha temporal)
- Atividades físicas (barras semanais)
- Comparativo multipet

#### Critérios de Aceite

- [ ] Responsivo e interativo
- [ ] Renderização < 2s
- [ ] Alto contraste (acessibilidade)
- [ ] Texto alternativo (screen readers)

---

### 7.8 RF-08: Geração de Relatórios

**Prioridade:** COULD HAVE ❌  
**Status:** Não Implementado

#### Descrição

Exportação de histórico clínico em PDF protegido por senha.

#### Conteúdo do Relatório

- Dados do tutor e pet
- Histórico de vacinas
- Consultas realizadas
- Medicamentos administrados
- Exames e laudos

#### Critérios de Aceite

- [ ] Geração em < 3s
- [ ] PDF < 2MB
- [ ] Protegido por senha
- [ ] Layout profissional

---

### 7.9 RF-09: Integração com RG Pet

**Prioridade:** SHOULD HAVE 🔄  
**Status:** Planejado

#### Descrição

Integração com sistema oficial do governo para importação automática de dados.

#### Fluxo

1. Usuário autoriza acesso (OAuth 2.0)
2. Sistema consulta API RG Pet
3. Importa dados oficiais
4. Mapeia para modelo interno
5. Atualiza cadastro do pet

#### Critérios de Aceite

- [ ] Protocolo HTTPS + JWT
- [ ] Tempo de importação < 3s
- [ ] Tratamento de erros de integração
- [ ] Logs de auditoria

---

### 7.10 RF-10: Consulta de Preferências

**Prioridade:** COULD HAVE ❌  
**Status:** Não Implementado

#### Descrição

Coleta anonimizada de opiniões sobre produtos e serviços.

#### Implementação

- Pop-ups contextuais na plataforma
- Respostas armazenadas sem dados pessoais
- Métricas de taxa de resposta (meta: 80%)

#### Critérios de Aceite

- [ ] Exibição via pop-ups
- [ ] Dados anonimizados
- [ ] Taxa de resposta monitorada

---

## 8. Requisitos Não Funcionais

### 8.1 Requisitos Não Funcionais Sistêmicos (RNFS)

#### RNFS-01 a RNFS-04: Segurança

| Código      | Requisito                                                                   | Natureza  | Tipo        |
| ----------- | --------------------------------------------------------------------------- | --------- | ----------- |
| **RNFS-01** | Criptografia base64 para dados sensíveis (senhas, dados clínicos, pessoais) | Segurança | Obrigatório |
| **RNFS-02** | Autenticação por token (JWT) em todas as rotas protegidas                   | Segurança | Obrigatório |
| **RNFS-03** | Expiração automática de sessão após 30min de inatividade                    | Segurança | Obrigatório |
| **RNFS-04** | Comunicação via HTTPS obrigatória                                           | Segurança | Obrigatório |
| **RNFS-17** | Backups automáticos diários com recuperação garantida                       | Segurança | Obrigatório |

#### RNFS-05 a RNFS-07: Desempenho

| Código      | Requisito                                                | Meta      | Tipo        |
| ----------- | -------------------------------------------------------- | --------- | ----------- |
| **RNFS-05** | Navegação fluida mesmo em conexões lentas                | -         | Desejável   |
| **RNFS-06** | Tempo médio de resposta < 2s (cadastro, login, consulta) | < 2s      | Obrigatório |
| **RNFS-07** | Suporte a 10.000 usuários simultâneos (v1.0)             | 10k users | Obrigatório |

#### RNFS-08 a RNFS-09: Portabilidade

| Código      | Requisito                                     | Tipo        |
| ----------- | --------------------------------------------- | ----------- |
| **RNFS-08** | Compatível com Chrome, Firefox, Edge e Safari | Obrigatório |
| **RNFS-09** | Responsivo em smartphones e tablets           | Obrigatório |

#### RNFS-10 a RNFS-15: Implementação e Padrões

| Código      | Requisito                                                           | Tipo        |
| ----------- | ------------------------------------------------------------------- | ----------- |
| **RNFS-10** | Uso exclusivo de softwares livres compatíveis com Vercel            | Obrigatório |
| **RNFS-11** | Consumo de APIs externas (RG Pet, geolocalização)                   | Obrigatório |
| **RNFS-12** | Autenticação API RG Pet conforme padrões governamentais (OAuth 2.0) | Obrigatório |
| **RNFS-13** | Versionamento em GitLab com commits claros                          | Obrigatório |
| **RNFS-14** | Arquitetura extensível sem necessidade de reescrita                 | Obrigatório |
| **RNFS-15** | Documentação de código (JSDoc/TSDoc)                                | Obrigatório |
| **RNFS-18** | Desenvolvimento em TypeScript                                       | Obrigatório |

#### RNFS-16: Disponibilidade

| Métrica     | Meta                      |
| ----------- | ------------------------- |
| **Uptime**  | 99.5% (≈ 4h downtime/mês) |
| **Horário** | 24/7                      |

#### RNFS-19 a RNFS-20: Legal (LGPD)

| Código      | Requisito                                            | Tipo        |
| ----------- | ---------------------------------------------------- | ----------- |
| **RNFS-19** | Conformidade com LGPD (consentimento explícito)      | Obrigatório |
| **RNFS-20** | Política de privacidade acessível no primeiro acesso | Obrigatório |

---
