# Trabalho Pokémon

Sistema web para gerenciar pokémons, treinadores e batalhas, desenvolvido como projeto final de uma matéria do último ano do curso técnico em Informática do CEFET.

## Funcionalidades

- Cadastro, edição e exclusão de pokémons, treinadores e batalhas
- Pesquisa de pokémons por nome, tipo ou nível
- Pesquisa de treinadores por nome, cidade ou idade
- Pesquisa de batalhas por treinador ou pokémon
- Pré-visualização das alterações em pokémons e batalhas

## Tecnologias

- Node.js com Express
- EJS
- MySQL
- HTML, CSS e JavaScript

## Como rodar

Você precisa ter instalados o [Node.js](https://nodejs.org) e o [XAMPP](https://www.apachefriends.org).

1. Clone o repositório e entre na pasta criada.
2. No XAMPP, inicie o **Apache** e o **MySQL**.
3. Em `http://localhost/phpmyadmin`, abra a aba **SQL** e execute o conteúdo de `POKEMON.sql`.
4. Instale as dependências:

   ```bash
   npm install
   ```

5. Inicie o servidor:

   ```bash
   node app.js
   ```

6. Acesse `http://localhost:3000`.

A conexão usa o usuário `root` sem senha, padrão do XAMPP. Se o seu MySQL for diferente, ajuste os dados no `app.js`.

## Observação

Excluir um pokémon ou um treinador também apaga as batalhas em que ele participou.