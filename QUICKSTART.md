# 🚀 Guia Rápido - TaskFlow

## Primeiros Passos

### 1. Configurar o Banco de Dados

Você precisa ter o PostgreSQL instalado e rodando. Depois:

```bash
# Crie o banco de dados
createdb taskflow

# Ou via psql
psql -U postgres
CREATE DATABASE taskflow;
\q
```

### 2. Configurar Variáveis de Ambiente

O arquivo `.env.example` já foi copiado. Edite `.env` com suas credenciais:

```env
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/taskflow?schema=public"
JWT_SECRET="troque-por-uma-chave-secreta-forte"
```

### 3. Executar Migrações

```bash
# Gerar o cliente Prisma e executar migrações
npx prisma migrate dev --name init

# Abrir Prisma Studio (opcional - para visualizar o banco)
npx prisma studio
```

### 4. Iniciar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📝 Fluxo de Uso

1. **Criar Conta**: Acesse `/register` e crie uma conta
2. **Fazer Login**: Faça login em `/login`
3. **Dashboard**: Você será redirecionado para `/dashboard`
4. **Criar Tarefa**: Clique em "Nova Tarefa"
5. **Gerenciar**: Edite, delete ou mova tarefas entre colunas

## 🧪 Executar Testes

```bash
# Executar todos os testes
npm test

# Modo watch
npm run test:watch
```

## 📊 Prisma Studio

Para visualizar e editar dados diretamente:

```bash
npx prisma studio
```

## 🐛 Troubleshooting

### Erro de conexão com o banco
- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no `.env`
- Teste a conexão: `psql -U seu_usuario -d taskflow`

### Erro "Prisma Client not generated"
```bash
npx prisma generate
```

### Erro de migração
```bash
# Resetar o banco (CUIDADO: apaga todos os dados)
npx prisma migrate reset

# Ou criar nova migração
npx prisma migrate dev
```

## 🎯 Próximos Passos

1. Teste todas as funcionalidades
2. Personalize as cores em `tailwind.config.ts`
3. Adicione mais testes
4. Prepare para deploy no Vercel

## 📚 Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Iniciar dev server
npm run build           # Build de produção
npm start               # Iniciar produção
npm run lint            # Executar linter

# Prisma
npx prisma studio       # Interface visual do banco
npx prisma migrate dev  # Criar migração
npx prisma generate     # Gerar cliente
npx prisma db push      # Push schema (dev)

# Testes
npm test                # Executar testes
npm run test:watch      # Modo watch
```

## 🎨 Customização

### Cores
Edite `app/globals.css` para mudar as cores do tema:

```css
:root {
  --primary: 262 83% 58%;  /* Roxo */
  /* ... outras cores ... */
}
```

### Componentes
Todos os componentes UI estão em `components/ui/` e podem ser customizados.

## 🚀 Deploy

### Vercel (Recomendado)

1. Push para GitHub
2. Importe no Vercel
3. Configure variáveis de ambiente
4. Deploy!

### Banco de Dados em Produção

Use um dos seguintes:
- **Neon**: https://neon.tech (PostgreSQL serverless)
- **Supabase**: https://supabase.com
- **Railway**: https://railway.app

Copie a `DATABASE_URL` e adicione nas variáveis de ambiente do Vercel.

## 💡 Dicas para Entrevista

Ao apresentar este projeto:

1. **Comece pelo problema**: "Criei um sistema Kanban para gerenciar tarefas"
2. **Destaque a stack**: Next.js, TypeScript, Prisma, PostgreSQL
3. **Mostre a arquitetura**: API Routes, validação, autenticação
4. **Demonstre**: Crie uma tarefa, mova entre colunas, mostre filtros
5. **Fale sobre decisões**: Por que JWT? Por que Prisma? Por que Zod?
6. **Mostre testes**: Rode `npm test` para demonstrar qualidade

### Script de 30 segundos

> "Construí o TaskFlow, um gerenciador de tarefas Kanban full-stack. Usei Next.js com TypeScript para frontend e backend, Prisma como ORM com PostgreSQL, implementei autenticação JWT, validação com Zod, e escrevi testes. O sistema tem CRUD completo, filtros, busca, e um board Kanban responsivo. Está pronto para deploy no Vercel."

---

**Boa sorte na sua entrevista! 🚀**
