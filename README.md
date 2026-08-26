# API Connect

## Objetivo

A API Connect é uma API REST desenvolvida como um MVP para gerenciamento de usuários. O projeto permite realizar operações de cadastro, consulta, atualização e remoção de usuários, seguindo os princípios da arquitetura REST e da separação de responsabilidades.

## Tecnologias utilizadas

- Node.js
- Express
- JavaScript
- JSON
- Git e GitHub
- REST Client para testes das requisições HTTP

## Como executar o projeto

### 1. Pré-requisitos

É necessário ter o Node.js e o npm instalados no computador.

Para verificar a instalação, execute:

```bash
node --version
npm --version

## Endpoints

| Método | Endpoint | Função |
|---|---|---|
| GET | `/api/` | Verifica se a API está funcionando |
| GET | `/api/usuarios` | Lista todos os usuários |
| GET | `/api/usuarios/:id` | Busca um usuário por ID |
| POST | `/api/usuarios` | Cadastra um novo usuário |
| PUT | `/api/usuarios/:id` | Atualiza um usuário |
| DELETE | `/api/usuarios/:id` | Exclui um usuário |

### Exemplo de cadastro

```json
{
  "nome": "Maria",
  "email": "maria@exemplo.com"
}