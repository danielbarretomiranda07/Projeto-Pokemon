CREATE DATABASE Pokemon;

USE pokemon;

CREATE TABLE pokemon (
    id_pokemon INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    img VARCHAR(100) NOT NULL,
    nvl INT NOT NULL
);

CREATE TABLE treinador (
    id_treinador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    idade INT NOT NULL,
    cidade VARCHAR(50) NOT NULL
);

CREATE TABLE treinador_pokemon (
    id_treinador INT,
    id_pokemon INT,
    FOREIGN KEY (id_treinador) REFERENCES treinador (id_treinador),
    FOREIGN KEY (id_pokemon) REFERENCES pokemon (id_pokemon),
    PRIMARY KEY (id_pokemon, id_treinador)
);

CREATE TABLE batalha ( 
    id_batalha INT AUTO_INCREMENT PRIMARY KEY, 
    id_treinador1 INT NOT NULL,
    id_pokemon1 INT NOT NULL, 
    id_treinador2 INT NOT NULL, 
    id_pokemon2 INT NOT NULL, 
    id_treinador_vencedor INT NOT NULL, 
    data DATE NOT NULL, 
    FOREIGN KEY (id_treinador1) REFERENCES treinador (id_treinador), 
    FOREIGN KEY (id_treinador2) REFERENCES treinador (id_treinador), 
    FOREIGN KEY (id_treinador_vencedor) REFERENCES treinador (id_treinador), 
    FOREIGN KEY (id_pokemon1) REFERENCES pokemon (id_pokemon), 
    FOREIGN KEY (id_pokemon2) REFERENCES pokemon (id_pokemon) 
);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('pikachu', 'elétrico', 'https://pngimg.com/uploads/pokemon/pokemon_PNG11.png', 12);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Ash', 10, 'Pallet');
INSERT INTO treinador_pokemon VALUES (1, 1);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Charmander', 'Fogo', 'https://www.pngmart.com/files/22/Charmander-Pokemon-PNG-Transparent.png', 8);
INSERT INTO treinador_pokemon VALUES (1, 2);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Bulbasaur', 'Grama/Veneno', 'https://img.pokemondb.net/artwork/vector/large/bulbasaur.png', 10);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Misty', 12, 'Cerulean');
INSERT INTO treinador_pokemon VALUES (2, 3);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Squirtle', 'Água', 'https://images.wikidexcdn.net/mwuploads/wikidex/e/e3/latest/20160309230820/Squirtle.png', 9);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Brock', 15, 'Pewter');
INSERT INTO treinador_pokemon VALUES (3, 4);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Jigglypuff', 'Fada', 'https://vignette2.wikia.nocookie.net/es.pokemon/images/a/a6/Jigglypuff_SSB4.png/revision/latest?cb=20150405121135', 7);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Gary', 11, 'Pallet');
INSERT INTO treinador_pokemon VALUES (4, 5);

INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (1, 1, 2, 3, 1, '2024-09-01');
INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (3, 4, 1, 2, 3, '2024-09-02');
INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (4, 5, 2, 3, 2, '2024-09-03');

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Lucario', 'Lutador/Aço', 'https://www.pngplay.com/wp-content/uploads/11/Lucario-Pokemon-PNG-HD-Photos.png', 33);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Arthur Marc', 19, 'SP');
INSERT INTO treinador_pokemon VALUES (5, 6);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Exeggutor', 'Planta/Psíquico', 'https://orig15.deviantart.net/9767/f/2011/119/b/e/103___exeggutor_by_meriimerodii-d3f6lmy.png', 35);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Daniel Barreto', 17, 'RJ');
INSERT INTO treinador_pokemon VALUES (6, 7);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Ditto', 'Normal', 'https://www.pngplay.com/wp-content/uploads/10/Ditto-Pokemon-PNG-HD-Quality.png', 37);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Samuel Oliver', 17, 'DC');
INSERT INTO treinador_pokemon VALUES (7, 8);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Feraligatr', 'Água/Sombrio', 'https://www.pngplay.com/wp-content/uploads/11/Feraligatr-PNG-Background.png', 36);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Larrate', 17, 'RJ');
INSERT INTO treinador_pokemon VALUES (8, 9);

INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (7, 8, 5, 6, 5, '2024-09-18');
INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (6, 7, 8, 9, 8, '2024-09-18');
INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (5, 6, 8, 9, 5, '2024-09-18');

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Gengar', 'Fantasma/Venenoso', 'https://orig04.deviantart.net/9411/f/2015/153/f/f/094_gengar_by_rayo123000-d8vpl5g.png', 32);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Rafael', 16, 'Viridian');
INSERT INTO treinador_pokemon VALUES (9, 10);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Pidgeot', 'Normal/Voador', 'https://images.wikidexcdn.net/mwuploads/wikidex/thumb/a/a9/latest/20141214190416/Pidgeot.png/1200px-Pidgeot.png', 30);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Evelyn', 18, 'Celadon');
INSERT INTO treinador_pokemon VALUES (10, 11);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Onix', 'Pedra/Terra', 'https://orig00.deviantart.net/d85d/f/2016/075/4/6/095_onix_by_rayo123000-d9vbjj3.png', 25);
INSERT INTO treinador (nome, idade, cidade) VALUES ('John', 20, 'Pewter');
INSERT INTO treinador_pokemon VALUES (11, 12);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Alakazam', 'Psíquico', 'https://stock.wikimini.org/w/images/1/1a/Image%2826%29.png', 34);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Lucia', 22, 'Lavender');
INSERT INTO treinador_pokemon VALUES (12, 13);

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Dragonite', 'Dragão/Voador', 'https://vignette2.wikia.nocookie.net/deadliestfiction/images/a/a6/Dragonite.png/revision/latest?cb=20141004194354', 45);
INSERT INTO treinador (nome, idade, cidade) VALUES ('Maya', 21, 'Cinnabar');
INSERT INTO treinador_pokemon VALUES (13, 14);

INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (9, 10, 11, 12, 9, '2024-09-20');
INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (10, 11, 12, 13, 10, '2024-09-21');
INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (13, 14, 9, 10, 13, '2024-09-22');

INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Salamence', 'Dragão/Voador', 'https://www.pngmart.com/files/22/Salamence-Pokemon-PNG-Isolated-Picture.png', 50);
INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Tyranitar', 'Pedra/Sombrio', 'https://img.pokemondb.net/artwork/vector/large/tyranitar.png', 55);
INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Garchomp', 'Dragão/Terra', 'https://img.pokemondb.net/artwork/vector/large/garchomp.png', 52);
INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Excadrill', 'Aço/Terra', 'https://img.pokemondb.net/artwork/vector/large/excadrill.png', 48);
INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Rotom', 'Elétrico/Fantasma', 'https://img.pokemondb.net/artwork/vector/large/rotom.png', 40);
INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Magnezone', 'Elétrico/Aço', 'https://img.pokemondb.net/artwork/vector/large/magnezone.png', 42);
INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Ferrothorn', 'Planta/Aço', 'https://static.pokemonpets.com/images/monsters-images-800-800/2598-Shiny-Ferrothorn.png', 47);
INSERT INTO pokemon (nome, tipo, img, nvl) VALUES ('Heatran', 'Fogo/Aço', 'https://i.pinimg.com/originals/3d/54/91/3d549114856a3f20e1a75235a5e43369.png', 50);

INSERT INTO treinador_pokemon VALUES (1, 15);
INSERT INTO treinador_pokemon VALUES (2, 16);
INSERT INTO treinador_pokemon VALUES (3, 17);
INSERT INTO treinador_pokemon VALUES (4, 18);
INSERT INTO treinador_pokemon VALUES (5, 19);
INSERT INTO treinador_pokemon VALUES (6, 20);
INSERT INTO treinador_pokemon VALUES (7, 21);
INSERT INTO treinador_pokemon VALUES (8, 22);
