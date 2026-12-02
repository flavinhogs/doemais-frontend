# Doe+ ❤️

**Uma doação. Muitas vidas.**

O Doe+ é uma aplicação web desenvolvida para facilitar a divulgação de campanhas de doação de sangue e aproximar potenciais doadores das oportunidades de doação.

O projeto foi desenvolvido como parte de uma atividade acadêmica, com o objetivo de aplicar conhecimentos de desenvolvimento Full Stack, integração entre aplicações e persistência de dados.

## Funcionalidades

### Área de campanhas
- Visualização das campanhas disponíveis.
- Consulta de informações como local, data, horário e quantidade de vagas.
- Formulário para demonstrar interesse em participar de uma campanha.

### Administração
- Cadastro de campanhas.
- Edição de campanhas existentes.
- Exclusão de campanhas.
- Visualização das inscrições realizadas.
- Validação de vagas disponíveis.
- Tratamento de erros e mensagens de confirmação.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| Angular | Desenvolvimento da interface |
| TypeScript | Lógica da aplicação |
| HTML | Estrutura das páginas |
| CSS | Estilização e responsividade |
| HttpClient | Comunicação com a API |
| Signals | Gerenciamento de estado |

## Arquitetura

O Doe+ utiliza uma arquitetura separada entre frontend e backend.

- **Frontend:** aplicação Angular responsável pela interface e interação com os usuários.
- **Backend:** API REST desenvolvida em Java com Spring Boot, responsável pelas regras de negócio e operações de dados.
- **Banco de dados:** H2, utilizado para persistência das informações.

A comunicação acontece por meio de requisições HTTP, com troca de dados no formato JSON.

## Como executar o frontend

### Pré-requisitos

- Node.js e npm instalados.
- Angular CLI instalado.
- Backend Doe+ configurado e em execução.

### 1. Clonar o repositório

```bash
git clone https://github.com/flavinhogs/doemais-frontend.git
```

### 2. Entrar na pasta do projeto

```bash
cd doemais-frontend
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar a aplicação

```bash
ng serve
```

### 5. Acessar no navegador

```text
http://localhost:4200
```

## Integração com o backend

O frontend realiza requisições à API do Doe+, disponibilizada localmente em:

```text
http://localhost:8080
```

As operações de campanhas e inscrições são realizadas por meio dos serviços Angular, que centralizam a comunicação com o backend.

Para o funcionamento completo da aplicação, o backend precisa estar em execução.

## Possíveis evoluções

- Implementação de autenticação e autorização para administradores.
- Melhorias de acessibilidade.
- Testes automatizados.
- Integração com hemocentros.
- Ampliação das funcionalidades de acompanhamento das campanhas.

## Contexto acadêmico

Projeto desenvolvido para fins educacionais, com foco no aprendizado de desenvolvimento Full Stack, integração entre frontend e backend e construção de aplicações web.

---

**Doe+ — Uma doação. Muitas vidas.**
## Desenvolvedor: Flávio Gonçalves da Silva
