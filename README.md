# TaskFlow - Gestão de Tarefas Kanban

[![CI](https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO>/actions/workflows/ci.yml/badge.svg)](https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO>/actions/workflows/ci.yml)
[![Coverage Status](https://codecov.io/gh/<YOUR_GITHUB_USERNAME>/<YOUR_REPO>/branch/main/graph/badge.svg)](https://codecov.io/gh/<YOUR_GITHUB_USERNAME>/<YOUR_REPO>)

![TaskFlow](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6.2-2D3748?logo=prisma)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)

**TaskFlow** é um sistema completo de gestão de tarefas estilo Kanban, desenvolvido para demonstrar habilidades full-stack em entrevistas técnicas. O projeto implementa autenticação JWT, CRUD completo, filtros avançados, e uma interface moderna e responsiva.

## 🚀 Demo

> **Deploy em breve**: Vercel (frontend + API) + Neon (PostgreSQL)

## ✨ Funcionalidades

### Módulo de Autenticação

- ✅ Cadastro de usuário com validação
- ✅ Login com JWT
- ✅ Proteção de rotas (frontend e backend)
- ✅ Hash de senha com bcrypt
- ✅ Endpoint `/me` para dados do usuário

### Módulo de Tarefas

- ✅ CRUD completo de tarefas
- ✅ Board Kanban com 3 colunas (To Do / Doing / Done)
- ✅ Prioridades (Baixa, Média, Alta)
- ✅ Tags customizáveis
- ✅ Data de vencimento
- ✅ Busca por texto
- ✅ Filtros por status e prioridade
- ✅ Paginação
- ✅ Mover tarefas entre colunas

### Qualidade & Boas Práticas

- ✅ Validação com Zod
- ✅ Tratamento de erros padronizado
- ✅ TypeScript strict mode
- ✅ Arquitetura limpa e escalável
- ✅ Componentes reutilizáveis
- ✅ Design system consistente

## 🛠️ Stack Tecnológica

### Frontend

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript 5.7**
- **Tailwind CSS 3.4**
- **Lucide Icons**

### Backend

- **Next.js API Routes**
- **Prisma ORM 6.2**
- **PostgreSQL**
- **JWT (jsonwebtoken)**
- **bcryptjs**

### Validação & Testes

- **Zod** (validação de schemas)
- **Jest** (testes unitários)
- **Supertest** (testes de API)

## 📦 Instalação

### Pré-requisitos

- Node.js 18+
- PostgreSQL 14+
- npm ou yarn

### Passo a Passo

1. **Clone o repositório**

```bash
git clone <seu-repositorio>
cd TaskFlow
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/taskflow?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. **Execute as migrações do banco**

```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. **Inicie o servidor de desenvolvimento**

```bash
npm run dev
```

6. **Acesse a aplicação**

```
http://localhost:3000
```

## 📚 API Endpoints

### Autenticação

| Método | Endpoint             | Descrição               | Auth |
| ------ | -------------------- | ----------------------- | ---- |
| POST   | `/api/auth/register` | Criar nova conta        | ❌   |
| POST   | `/api/auth/login`    | Fazer login             | ❌   |
| GET    | `/api/me`            | Dados do usuário logado | ✅   |

### Tarefas

| Método | Endpoint                | Descrição                    | Auth |
| ------ | ----------------------- | ---------------------------- | ---- |
| GET    | `/api/tasks`            | Listar tarefas (com filtros) | ✅   |
| POST   | `/api/tasks`            | Criar nova tarefa            | ✅   |
| GET    | `/api/tasks/:id`        | Buscar tarefa por ID         | ✅   |
| PATCH  | `/api/tasks/:id`        | Atualizar tarefa             | ✅   |
| DELETE | `/api/tasks/:id`        | Deletar tarefa               | ✅   |
| PATCH  | `/api/tasks/:id/status` | Mover tarefa entre colunas   | ✅   |

### Exemplos de Requisição

**Registrar usuário:**

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "senha123"
  }'
```

**Criar tarefa:**

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "title": "Implementar autenticação",
    "description": "Adicionar JWT ao backend",
    "priority": "HIGH",
    "dueDate": "2026-01-10T00:00:00.000Z",
    "tags": ["backend", "auth"]
  }'
```

**Listar tarefas com filtros:**

```bash
curl "http://localhost:3000/api/tasks?status=TODO&priority=HIGH&search=auth&page=1" \
  -H "Authorization: Bearer SEU_TOKEN"
```

## 🗂️ Estrutura do Projeto

```
TaskFlow/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── register/route.ts
│   │   ├── me/route.ts
│   │   └── tasks/
│   │       ├── route.ts
│   │       └── [id]/
│   │           ├── route.ts
│   │           └── status/route.ts
│   ├── dashboard/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── label.tsx
│   │   └── textarea.tsx
│   ├── navbar.tsx
│   ├── task-card.tsx
│   └── task-modal.tsx
├── hooks/
│   ├── use-auth.ts
│   └── use-api.ts
├── lib/
│   ├── auth.ts
│   ├── errors.ts
│   ├── middleware.ts
│   ├── prisma.ts
│   ├── utils.ts
│   └── validations.ts
├── prisma/
│   └── schema.prisma
├── types/
│   └── index.ts
├── .env.example
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🧪 Testes

```bash
# Executar todos os testes
npm test

# Executar em modo watch
npm run test:watch
```

## 🎨 Design System

O projeto utiliza um design system consistente com:

- **Cores**: Sistema de cores com suporte a dark mode
- **Tipografia**: Inter font family
- **Componentes**: Biblioteca de componentes reutilizáveis
- **Animações**: Transições suaves e micro-interações
- **Responsividade**: Mobile-first approach

## 🚀 Deploy

### Vercel (Recomendado)

1. Faça push do código para o GitHub
2. Importe o projeto no Vercel
3. Configure as variáveis de ambiente
4. Deploy automático!

### Banco de Dados

Opções recomendadas:

- **Neon** (PostgreSQL serverless)
- **Supabase** (PostgreSQL com features extras)
- **Railway** (PostgreSQL tradicional)

## 🗺️ Roadmap

Funcionalidades futuras:

- [ ] Drag and drop nativo para mover tarefas
- [ ] Notificações em tempo real
- [ ] Colaboração em equipe
- [ ] Anexos de arquivos
- [ ] Comentários em tarefas
- [ ] Dashboard com estatísticas
- [ ] Exportação de dados (CSV/PDF)
- [ ] Temas customizáveis
- [ ] PWA (Progressive Web App)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido como projeto de portfólio para demonstrar habilidades full-stack.

---

## 💡 Decisões Técnicas

### Por que Next.js?

- Full-stack em um único framework
- API Routes integradas
- Otimizações automáticas
- Excelente DX (Developer Experience)

### Por que Prisma?

- Type-safety completo
- Migrations automáticas
- Excelente integração com TypeScript
- Query builder intuitivo

### Por que JWT?

- Stateless authentication
- Fácil de escalar
- Compatível com múltiplos clientes
- Padrão da indústria

### Por que Zod?

- Validação type-safe
- Inferência automática de tipos
- Mensagens de erro customizáveis
- Excelente DX

---

**⭐ Se este projeto foi útil, considere dar uma estrela!**
