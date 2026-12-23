# Projeto Pokémon

**Português** | [English](README.en.md)

Sistema web para gerenciar pokemons, treinadores e batalhas, desenvolvido como projeto final de uma matéria do último ano do curso técnico em Informática do CEFET.

## Funcionalidades

- Cadastro, edição e exclusão de pokemons, treinadores e batalhas
- Pesquisa de pokemons por nome, tipo ou nível
- Pesquisa de treinadores por nome, cidade ou idade
- Pesquisa de batalhas por treinador ou pokémon
- Pré-visualização das alterações em pokemons e batalhas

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

## Telas

<p align="center">
  <b>Pokemons</b><br>
  <img src="screenshots/pesquisa-pokemons.png" alt="Lista de pokemons" width="70%">
</p>

<p align="center">
  <b>Batalhas</b><br>
  <img src="screenshots/pesquisa-batalhas.png" alt="Lista de batalhas" width="70%">
</p>

<p align="center">
  <b>Treinadores</b><br>
  <img src="screenshots/pesquisa-treinadores.png" alt="Lista de treinadores" width="70%">
</p>

<p align="center">
  <b>Cadastro de Pokemon</b><br>
  <img src="screenshots/cadastro-pokemons.png" alt="Cadastro de pokemon" width="70%">
</p>

<p align="center">
  <b>Modificação de Batalha</b><br>
  <img src="screenshots/modificar-batalhas.png" alt="Modificação de batalha" width="70%">
</p>

> O sistema também tem telas para cadastrar treinadores e batalhas e para modificar pokémons e treinadores.