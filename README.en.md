# Pokémon Project

[Português](README.md) | **English**

A web system to manage Pokémon, trainers and battles, developed as the final project for a course in the last year of the IT technician program at CEFET (Brazil).

The application interface is in Portuguese.

## Features

- Create, edit and delete Pokémon, trainers and battles
- Search Pokémon by name, type or level
- Search trainers by name, city or age
- Search battles by trainer or Pokémon
- Live preview of changes to Pokémon and battles

## Technologies

- Node.js with Express
- EJS
- MySQL
- HTML, CSS and JavaScript

## How to run

You need [Node.js](https://nodejs.org) and [XAMPP](https://www.apachefriends.org) installed.

1. Clone the repository and open the created folder.
2. In XAMPP, start **Apache** and **MySQL**.
3. At `http://localhost/phpmyadmin`, open the **SQL** tab and run the contents of `POKEMON.sql`.
4. Install the dependencies:

   ```bash
   npm install
   ```

5. Start the server:

   ```bash
   node app.js
   ```

6. Open `http://localhost:3000`.

The connection uses the `root` user with no password, the XAMPP default. If your MySQL setup is different, change the settings in `app.js`.

## Screenshots

<p align="center">
  <b>Pokémon</b><br>
  <img src="screenshots/pesquisa-pokemons.png" alt="Pokémon list" width="70%">
</p>

<p align="center">
  <b>Battles</b><br>
  <img src="screenshots/pesquisa-batalhas.png" alt="Battle list" width="70%">
</p>

<p align="center">
  <b>Trainers</b><br>
  <img src="screenshots/pesquisa-treinadores.png" alt="Trainer list" width="70%">
</p>

<p align="center">
  <b>Add Pokémon</b><br>
  <img src="screenshots/cadastro-pokemons.png" alt="Add Pokémon form" width="70%">
</p>

<p align="center">
  <b>Edit battle</b><br>
  <img src="screenshots/modificar-batalhas.png" alt="Edit battle form" width="70%">
</p>

> The system also has screens to add trainers and battles, and to edit Pokémon and trainers.