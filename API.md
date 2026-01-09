# 📡 API Documentation - TaskFlow

## Base URL
```
http://localhost:3000/api
```

## Authentication

Todas as rotas protegidas requerem um token JWT no header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
Cria uma nova conta de usuário.

**Endpoint:** `POST /auth/register`

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

**Response:** `201 Created`
```json
{
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@example.com",
    "createdAt": "2026-01-05T21:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- `400` - Validation error
- `409` - Email já cadastrado

---

### Login
Autentica um usuário existente.

**Endpoint:** `POST /auth/login`

**Body:**
```json
{
  "email": "joao@example.com",
  "password": "senha123"
}
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@example.com",
    "createdAt": "2026-01-05T21:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- `400` - Validation error
- `401` - Credenciais inválidas

---

### Get Current User
Retorna informações do usuário autenticado.

**Endpoint:** `GET /me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@example.com",
    "createdAt": "2026-01-05T21:00:00.000Z"
  }
}
```

**Errors:**
- `401` - Token inválido ou não fornecido

---

## 📋 Task Endpoints

### List Tasks
Lista todas as tarefas do usuário com filtros e paginação.

**Endpoint:** `GET /tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): `TODO` | `DOING` | `DONE`
- `priority` (optional): `LOW` | `MEDIUM` | `HIGH`
- `search` (optional): Busca por título ou descrição
- `page` (optional): Número da página (default: 1)
- `limit` (optional): Items por página (default: 20, max: 100)

**Example:**
```
GET /tasks?status=TODO&priority=HIGH&search=bug&page=1&limit=10
```

**Response:** `200 OK`
```json
{
  "tasks": [
    {
      "id": "uuid",
      "userId": "uuid",
      "title": "Corrigir bug de autenticação",
      "description": "Usuários não conseguem fazer login",
      "status": "TODO",
      "priority": "HIGH",
      "dueDate": "2026-01-10T00:00:00.000Z",
      "createdAt": "2026-01-05T21:00:00.000Z",
      "updatedAt": "2026-01-05T21:00:00.000Z",
      "tags": [
        {
          "id": "uuid",
          "name": "bug",
          "userId": "uuid",
          "createdAt": "2026-01-05T21:00:00.000Z"
        }
      ]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

---

### Create Task
Cria uma nova tarefa.

**Endpoint:** `POST /tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "Implementar dashboard",
  "description": "Criar página de dashboard com gráficos",
  "priority": "MEDIUM",
  "status": "TODO",
  "dueDate": "2026-01-15T00:00:00.000Z",
  "tags": ["frontend", "dashboard"]
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "userId": "uuid",
  "title": "Implementar dashboard",
  "description": "Criar página de dashboard com gráficos",
  "status": "TODO",
  "priority": "MEDIUM",
  "dueDate": "2026-01-15T00:00:00.000Z",
  "createdAt": "2026-01-05T21:00:00.000Z",
  "updatedAt": "2026-01-05T21:00:00.000Z",
  "tags": [
    {
      "id": "uuid",
      "name": "frontend",
      "userId": "uuid",
      "createdAt": "2026-01-05T21:00:00.000Z"
    },
    {
      "id": "uuid",
      "name": "dashboard",
      "userId": "uuid",
      "createdAt": "2026-01-05T21:00:00.000Z"
    }
  ]
}
```

**Errors:**
- `400` - Validation error
- `401` - Não autenticado

---

### Get Task by ID
Retorna uma tarefa específica.

**Endpoint:** `GET /tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "userId": "uuid",
  "title": "Implementar dashboard",
  "description": "Criar página de dashboard com gráficos",
  "status": "TODO",
  "priority": "MEDIUM",
  "dueDate": "2026-01-15T00:00:00.000Z",
  "createdAt": "2026-01-05T21:00:00.000Z",
  "updatedAt": "2026-01-05T21:00:00.000Z",
  "tags": [...]
}
```

**Errors:**
- `401` - Não autenticado
- `404` - Tarefa não encontrada

---

### Update Task
Atualiza uma tarefa existente.

**Endpoint:** `PATCH /tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:** (todos os campos são opcionais)
```json
{
  "title": "Implementar dashboard completo",
  "description": "Adicionar gráficos e métricas",
  "priority": "HIGH",
  "status": "DOING",
  "dueDate": "2026-01-12T00:00:00.000Z",
  "tags": ["frontend", "dashboard", "charts"]
}
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "userId": "uuid",
  "title": "Implementar dashboard completo",
  "description": "Adicionar gráficos e métricas",
  "status": "DOING",
  "priority": "HIGH",
  "dueDate": "2026-01-12T00:00:00.000Z",
  "createdAt": "2026-01-05T21:00:00.000Z",
  "updatedAt": "2026-01-05T22:00:00.000Z",
  "tags": [...]
}
```

**Errors:**
- `400` - Validation error
- `401` - Não autenticado
- `404` - Tarefa não encontrada

---

### Update Task Status
Atualiza apenas o status da tarefa (útil para mover entre colunas).

**Endpoint:** `PATCH /tasks/:id/status`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "status": "DOING"
}
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "userId": "uuid",
  "title": "Implementar dashboard",
  "status": "DOING",
  ...
}
```

**Errors:**
- `400` - Validation error
- `401` - Não autenticado
- `404` - Tarefa não encontrada

---

### Delete Task
Deleta uma tarefa.

**Endpoint:** `DELETE /tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "message": "Tarefa deletada com sucesso"
}
```

**Errors:**
- `401` - Não autenticado
- `404` - Tarefa não encontrada

---

## 📊 Data Models

### User
```typescript
{
  id: string;
  name: string;
  email: string;
  createdAt: string;
}
```

### Task
```typescript
{
  id: string;
  userId: string;
  title: string;
  description: string | null;
  status: 'TODO' | 'DOING' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  tags: Tag[];
}
```

### Tag
```typescript
{
  id: string;
  name: string;
  userId: string;
  createdAt: string;
}
```

---

## 🔒 Security

- Senhas são hasheadas com bcrypt (10 rounds)
- Tokens JWT expiram em 7 dias (configurável)
- Todas as rotas de tarefas verificam ownership
- Validação de entrada com Zod em todos os endpoints

---

## ⚠️ Error Responses

Todos os erros seguem o formato:

```json
{
  "error": "Mensagem de erro"
}
```

Ou para erros de validação:

```json
{
  "error": "Validation error",
  "details": [
    {
      "field": "email",
      "message": "Email inválido"
    }
  ]
}
```

### Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (duplicate)
- `500` - Internal Server Error

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

### Create Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Test Task",
    "priority": "HIGH",
    "tags": ["test"]
  }'
```

### List Tasks
```bash
curl http://localhost:3000/api/tasks?status=TODO \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📝 Notes

- Todas as datas estão em formato ISO 8601
- Tags são criadas automaticamente se não existirem
- Tags são únicas por usuário (mesmo nome pode existir para usuários diferentes)
- Paginação usa 1-based indexing
- Busca é case-insensitive
