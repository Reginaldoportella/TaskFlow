# 🚀 Checklist de Deploy - TaskFlow

## Pré-Deploy

### ✅ Código
- [ ] Todos os testes passando (`npm test`)
- [ ] Build de produção funcionando (`npm run build`)
- [ ] Sem erros de lint (`npm run lint`)
- [ ] Sem console.logs desnecessários
- [ ] Variáveis de ambiente documentadas

### ✅ Segurança
- [ ] JWT_SECRET forte e único
- [ ] Senhas hasheadas (bcrypt)
- [ ] Validação em todos os endpoints
- [ ] CORS configurado
- [ ] Rate limiting (opcional)

### ✅ Banco de Dados
- [ ] Migrations criadas
- [ ] Schema validado
- [ ] Indexes otimizados
- [ ] Backup strategy definida

---

## Deploy no Vercel

### 1. Preparar Repositório

```bash
# Inicializar git (se ainda não fez)
git init
git add .
git commit -m "Initial commit: TaskFlow project"

# Criar repositório no GitHub
# Depois:
git remote add origin https://github.com/seu-usuario/taskflow.git
git branch -M main
git push -u origin main
```

### 2. Configurar Banco de Dados

#### Opção A: Neon (Recomendado)

1. Acesse https://neon.tech
2. Crie uma conta
3. Crie um novo projeto
4. Copie a connection string
5. Formato: `postgresql://user:password@host/database?sslmode=require`

#### Opção B: Supabase

1. Acesse https://supabase.com
2. Crie um novo projeto
3. Vá em Settings > Database
4. Copie a connection string (modo "Session")

#### Opção C: Railway

1. Acesse https://railway.app
2. Crie um novo projeto
3. Adicione PostgreSQL
4. Copie a connection string

### 3. Deploy no Vercel

1. **Acessar Vercel**
   - Vá para https://vercel.com
   - Faça login com GitHub

2. **Importar Projeto**
   - Click "Add New Project"
   - Selecione o repositório TaskFlow
   - Click "Import"

3. **Configurar Variáveis de Ambiente**
   
   Adicione as seguintes variáveis:
   
   ```env
   DATABASE_URL=sua_connection_string_do_neon
   JWT_SECRET=sua_chave_secreta_forte_aqui
   JWT_EXPIRES_IN=7d
   NEXT_PUBLIC_APP_URL=https://seu-app.vercel.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Aguarde o build
   - Vercel vai executar automaticamente:
     - `npm install`
     - `npm run build`

### 4. Executar Migrations

Após o primeiro deploy:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Link ao projeto
vercel link

# Executar migrations
vercel env pull .env.production
npx prisma migrate deploy
```

Ou use o Prisma Data Platform:
1. Acesse https://cloud.prisma.io
2. Conecte seu banco
3. Execute migrations pela interface

### 5. Verificar Deploy

- [ ] Site acessível
- [ ] Registro funcionando
- [ ] Login funcionando
- [ ] CRUD de tarefas funcionando
- [ ] Filtros funcionando
- [ ] Responsivo em mobile

---

## Configurações Adicionais (Opcional)

### Custom Domain

1. No Vercel, vá em Settings > Domains
2. Adicione seu domínio
3. Configure DNS conforme instruções

### Analytics

```bash
npm install @vercel/analytics
```

Em `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Monitoring

1. **Sentry** (Error Tracking)
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

2. **Vercel Speed Insights**
```bash
npm install @vercel/speed-insights
```

---

## Pós-Deploy

### ✅ Testes em Produção
- [ ] Criar conta de teste
- [ ] Testar todas as funcionalidades
- [ ] Verificar performance (Lighthouse)
- [ ] Testar em diferentes dispositivos
- [ ] Verificar logs no Vercel

### ✅ Documentação
- [ ] Atualizar README com link do deploy
- [ ] Adicionar screenshots
- [ ] Criar GIF de demonstração (opcional)

### ✅ SEO
- [ ] Verificar meta tags
- [ ] Submeter ao Google Search Console
- [ ] Criar sitemap (opcional)

---

## Troubleshooting

### Build Falha

**Erro: "Cannot find module"**
```bash
# Verificar package.json
npm install
npm run build
```

**Erro: "Prisma Client not generated"**
- Adicionar ao `package.json`:
```json
{
  "scripts": {
    "postinstall": "prisma generate"
  }
}
```

### Database Connection Error

1. Verificar DATABASE_URL
2. Confirmar que o banco está acessível
3. Verificar SSL mode (adicionar `?sslmode=require`)
4. Testar localmente com a mesma URL

### JWT Errors

1. Verificar JWT_SECRET está definido
2. Confirmar que é uma string forte
3. Não usar espaços ou caracteres especiais

---

## Comandos Úteis

```bash
# Ver logs em tempo real
vercel logs

# Ver deployments
vercel ls

# Rollback para versão anterior
vercel rollback

# Executar comando no ambiente de produção
vercel env pull
```

---

## Checklist Final

- [ ] ✅ Deploy realizado com sucesso
- [ ] ✅ Banco de dados configurado
- [ ] ✅ Migrations executadas
- [ ] ✅ Variáveis de ambiente configuradas
- [ ] ✅ Todas as funcionalidades testadas
- [ ] ✅ Performance verificada
- [ ] ✅ README atualizado com link
- [ ] ✅ Screenshots adicionados
- [ ] ✅ Projeto pronto para apresentar

---

## Links Úteis

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deploy**: https://nextjs.org/docs/deployment
- **Prisma Deploy**: https://www.prisma.io/docs/guides/deployment
- **Neon Docs**: https://neon.tech/docs
- **Supabase Docs**: https://supabase.com/docs

---

**🎉 Parabéns! Seu projeto está no ar!**

Compartilhe o link:
```
https://taskflow.vercel.app
```

(substitua pelo seu domínio real)
