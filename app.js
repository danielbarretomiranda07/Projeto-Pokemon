const mysql = require('mysql2')
const express = require('express')
const ejs = require('ejs')
const path = require('path');
const bodyParser = require('body-parser');
const { error } = require('console');

const app = express()
const port = 3000

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const SELECT_BATALHA = 'b.id_batalha, t1.id_treinador AS id_t1, t1.nome AS nome_t1, p1.id_pokemon AS id_p1, p1.nome AS nome_p1, p1.img AS img_p1, t2.id_treinador AS id_t2, t2.nome AS nome_t2, p2.id_pokemon AS id_p2, p2.nome AS nome_p2, p2.img AS img_p2, tv.id_treinador AS id_tv, tv.nome AS nome_tv, b.data'

const db = mysql.createConnection({
    host: 'localhost', 
    user: 'root',
    password: '',
    database: 'pokemon'
});

db.connect((error)=>{
    if(error){
        console.log('Erro ao conectar com o MySQL', error);
    }else {
        console.log('Conectado ao MySQL!')
    }
})

app.get('/', (req, res) => {
    db.query('SELECT * FROM pokemon', (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa pokemons', error)
        } else {
            res.render('pesquisas/pesqPoke', { pokemons: results })
        }
    })
})

app.get('/pesquisarPokemon', (req, res) => {
    let pesquisa = req.query.pesquisa
    
    if(!pesquisa) pesquisa = '' 

    db.query('SELECT * FROM pokemon WHERE nome LIKE ? OR tipo LIKE ? OR nvl LIKE ?', [`%${pesquisa}%`, `%${pesquisa}%`, `%${pesquisa}%`], (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa pokemons', error)
        } else {
            res.render('pesquisas/pesqPoke', { pokemons: results })
        }
    })
})

app.get('/pesquisarTreinador', (req, res) => {
    let data = req.query.data

    if(!data) data = ''

    db.query('SELECT * FROM treinador WHERE nome LIKE ? OR cidade LIKE ? OR idade LIKE ?', [`%${data}%`, `%${data}%`, `%${data}%`], (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa treinadores', error)
        } else {
            res.render('pesquisas/pesqTrei', { treinadores: results })
        }
    })
})

app.get('/pesquisarBatalha', (req,res) => {
    let data = req.query.data;

    if(!data) data = ''

    db.query(`SELECT ${SELECT_BATALHA} FROM batalha b JOIN treinador t1 ON b.id_treinador1 = t1.id_treinador JOIN pokemon p1 ON b.id_pokemon1 = p1.id_pokemon JOIN treinador t2 ON b.id_treinador2 = t2.id_treinador JOIN pokemon p2 ON b.id_pokemon2 = p2.id_pokemon JOIN treinador tv ON b.id_treinador_vencedor = tv.id_treinador WHERE t1.nome LIKE ? OR t2.nome LIKE ? OR p1.nome LIKE ? OR p2.nome LIKE ? ORDER BY b.id_batalha`, [`%${data}%`, `%${data}%`, `%${data}%`, `%${data}%`], (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa de batalhas', error)
        } else {
            res.render('pesquisas/pesqBata', { batalhas: results })
        }
    })
})

app.get('/informacoesPokemon', (req,res) => {
    const id_pokemon = req.query.id_pokemon

    db.query(`SELECT * FROM pokemon WHERE id_pokemon = ?`, [id_pokemon], (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa de pokemon', error)
        } else {
            res.render('infos/infoPokemon', { pokemon: results[0] })
        }
    })
})

app.post('/atualizarPokemon', (req,res) => {
    const id_pokemon = req.body.inputIdHidden
    const nome = req.body.inputNome
    const tipo = req.body.inputTipo
    const nvl = req.body.inputNvl
    const img = req.body.inputImg
    const id_treinador = req.body.inputTreinador

    db.query(`UPDATE pokemon SET nome = ?, tipo = ?, nvl = ?, img = ? WHERE id_pokemon = ?`, [nome, tipo, nvl, img, id_pokemon], (error, results) => {
        if(error) return console.log('Error /atualizarPokemon1: ', error)
        else {
            
            db.query('UPDATE treinador_pokemon SET id_treinador = ?, id_pokemon = ? WHERE id_pokemon = ?', [id_treinador, id_pokemon, id_pokemon], (error, results) => {
                if(error) return console.log('Error /atualizarPokemon1: ', error)
                
                res.redirect('/pesquisarPokemon')
            })

        }
    })
})

app.get('/informacoesTreinador', (req,res) => {
    const id_treinador = req.query.id_treinador

    db.query(`SELECT * FROM treinador WHERE id_treinador = ?`, [id_treinador], (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa de treinador', error)
        } else {
            res.render('infos/infoTreinador', { treinador: results[0] })
        }
    })
})

app.post('/atualizarTreinador', (req,res) => {
    const id_treinador = req.body.inputIdHidden
    const nome = req.body.inputNome
    const idade = req.body.inputIdade
    const cidade = req.body.inputCidade

    db.query(`UPDATE treinador SET nome = ?, idade = ?, cidade = ? WHERE id_treinador = ?`, [nome, idade, cidade, id_treinador], (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa de treinador', error)
        } else {
            res.redirect('/pesquisarTreinador')
        }
    })
})

app.get('/informacoesBatalha', (req,res) => {
    const id_batalha = req.query.id_batalha

    let query, treinadores

    db.query(`SELECT p.*, tp.id_treinador FROM pokemon p JOIN treinador_pokemon tp ON p.id_pokemon = tp.id_pokemon ORDER BY tp.id_treinador`, (error, results) => {
        if(error) console.log('Houve um erro na pesquisa de pokemon ou treinado_pokemon')
        else query = results
    })

    db.query(`SELECT nome FROM treinador`, (error, results) => {
        if(error) console.log('Houve um erro na pesquisa de treinador')
        else treinadores = results
    })

    db.query(`SELECT ${SELECT_BATALHA} FROM batalha b JOIN treinador t1 ON b.id_treinador1 = t1.id_treinador JOIN pokemon p1 ON b.id_pokemon1 = p1.id_pokemon JOIN treinador t2 ON b.id_treinador2 = t2.id_treinador JOIN pokemon p2 ON b.id_pokemon2 = p2.id_pokemon JOIN treinador tv ON b.id_treinador_vencedor = tv.id_treinador WHERE b.id_batalha = ? ORDER BY b.id_batalha`, [id_batalha], (error, results) => {
        if(error) console.log('Houve um erro na pesquisa de batalha', error)
        else res.render('infos/infobatalha', { batalha: results[0], listaPokemons: query, treinadores: treinadores })
    })
})

app.post('/atualizarBatalha', (req,res) => {
    const id_batalha = req.body.inputIdHidden
    const id_treinador1 = req.body.inputIdTreinador1
    const id_treinador2 = req.body.inputIdTreinador2
    const id_treinador_vencedor = req.body.inputIdTreinadorVencedor
    const id_pokemon1 = req.body.inputIdPokemon1
    const id_pokemon2 = req.body.inputIdPokemon2
    const data = req.body.inputData

    db.query(`UPDATE batalha SET id_treinador1 = ?, id_pokemon1 = ?, id_treinador2 = ?, id_pokemon2 = ?, id_treinador_vencedor = ?, data = ? WHERE id_batalha = ?`, [id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data, id_batalha], (error, results) => {
        if(error) {
            console.log('Houve um erro na pesquisa de batalha', error)
        } else {
            res.redirect('/pesquisarBatalha')
        }
    })
})

app.get('/listaTreinadores', (req, res) => {
    db.query('SELECT id_treinador, nome FROM treinador', (error, results) => {
        res.send(results)
    })
})

app.get('/listaTreinadorPokemon', (req, res) => {
    let id_pokemon = req.query.id_pokemon
    let id_treinador = req.query.id_treinador

    db.query('SELECT t.id_treinador, t.nome as nome_t, p.id_pokemon, p.nome as nome_p FROM treinador t JOIN treinador_pokemon tp ON t.id_treinador = tp.id_treinador JOIN pokemon p ON tp.id_pokemon = p.id_pokemon WHERE (? IS NULL OR tp.id_treinador = ?) AND (? IS NULL OR tp.id_pokemon = ?)', [id_treinador || null, id_treinador || null, id_pokemon || null, id_pokemon || null], (error, results) => {
        if(error) return console.log('Error /listaTreinadorPokemon:', error)
        res.send(results)
    })
})

app.get('/cadastrarPokemon', (req, res) => {
    res.render('adicionar/adicionarPokemon')
})

app.post('/insertPokemon', (req, res) => {
    const nome = req.body.inputNome
    const tipo = req.body.inputTipo
    const nvl = req.body.inputNvl
    const img = req.body.inputImg
    const id_treinador = req.body.inputTreinador

    db.query('INSERT INTO pokemon (nome, tipo, img, nvl) VALUES (?, ?, ?, ?)', [nome, tipo, img, nvl], (error, results) => {
        if(error) return console.log('Error /insertPokemon1:', error)
            
        db.query('SELECT id_pokemon FROM pokemon ORDER BY id_pokemon DESC', (error, results) => {
            if(error) return console.log('Error /insertPokemon2:', error)

            const id_pokemon = results[0].id_pokemon
            db.query('INSERT INTO treinador_pokemon VALUES (?, ?)', [id_treinador, id_pokemon], (error, results) => {
                if(error) return console.log('Error /insertPokemon3:', error)
                    res.redirect('/')
            })
        })
    })
})

app.get('/cadastrarTreinador', (req, res) => {
    res.render('adicionar/adicionarTreinador')
})

app.post('/insertTreinador', (req, res) => {
    const nome = req.body.inputNome
    const idade = req.body.inputIdade
    const cidade = req.body.inputCidade

    db.query('INSERT INTO treinador (nome, idade, cidade) VALUES (?, ?, ?)', [nome, idade, cidade], (error, results) => {
        if(error) return console.log('Error /insertTreinador1:', error)
            
        res.redirect('/pesquisarTreinador')
    })    
})

app.get('/cadastrarBatalha', (req, res) => {
    res.render('adicionar/adicionarBatalha')
})

app.post('/insertBatalha', (req, res) => {
    const inputIdTreinador1 = req.body.inputIdTreinador1
    const inputIdPokemon1 = req.body.inputIdPokemon1

    const inputIdTreinador2 = req.body.inputIdTreinador2
    const inputIdPokemon2 = req.body.inputIdPokemon2
    
    const inputIdTreinadorVencedor = req.body.inputIdTreinadorVencedor
    const inputData = req.body.inputData

    db.query('INSERT INTO batalha (id_treinador1, id_pokemon1, id_treinador2, id_pokemon2, id_treinador_vencedor, data) VALUES (?, ?, ?, ?, ?, ?)', [inputIdTreinador1, inputIdPokemon1, inputIdTreinador2, inputIdPokemon2, inputIdTreinadorVencedor, inputData], (error, results) => {
        if(error) return console.log('Error /insertBatalha1:', error)
            
        res.redirect('/pesquisarBatalha')
    })    
})
    
app.post('/deletarBatalha', (req, res) => {
    const id_batalha = req.body.inputIdHidden
    
    db.query('DELETE FROM batalha WHERE id_batalha = ?', [id_batalha], (error, results) => {
        if(error) return console.log('Error /deletarBatalha1:', error)
        console.log('Batalha deletada')
        res.redirect('/pesquisarBatalha')
    })
})

app.post('/deletarTreinador', (req, res) => {
    const id_treinador = req.body.inputIdHidden

    db.query('DELETE FROM treinador_pokemon WHERE id_treinador = ?', [id_treinador], (error, results) => {
        if(error) return console.log('Error /deletarTreinador1:', error)
    })
    
    db.query('DELETE FROM batalha WHERE id_treinador1 = ? OR id_treinador2 = ?', [id_treinador, id_treinador], (error, results) => {
        if(error) return console.log('Error /deletarTreinador2:', error)
    })
    
    db.query('DELETE FROM treinador WHERE id_treinador = ?', [id_treinador], (error, results) => {
        if(error) return console.log('Error /deletarTreinador3:', error)
        console.log('treinador deletado')
        res.redirect('/pesquisarTreinador')
    })
})

app.post('/deletarPokemon', (req, res) => {
    console.log('Chegou no excluir:', req.body)
    const id_pokemon = req.body.inputIdHidden

    const falhou = (error) => {
        console.log('Error /deletarPokemon:', error)
        res.status(500).send('Erro ao excluir o pokemon')
    }

    db.query('DELETE FROM batalha WHERE id_pokemon1 = ? OR id_pokemon2 = ?', [id_pokemon, id_pokemon], (error) => {
        if(error) return falhou(error)

        db.query('DELETE FROM treinador_pokemon WHERE id_pokemon = ?', [id_pokemon], (error) => {
            if(error) return falhou(error)

            db.query('DELETE FROM pokemon WHERE id_pokemon = ?', [id_pokemon], (error) => {
                if(error) return falhou(error)
                res.redirect('/pesquisarPokemon')
            })
        })
    })
})

app.listen(port, () => {
    console.log('Servidor iniciado: http://localhost:3000')
})
