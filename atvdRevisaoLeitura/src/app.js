import express from "express";
import mysql2 from "mysql2/promise";
import cors from "cors";
const pool = await mysql2.createConnection({
    host: "localhost",
    user: "root",
    password: "senai",
    database: "leitura",
});

const app = express();
app.use(express.json())
app.use(cors());


// BUSCAR/ID, CRIAR, ATUALIZAR E DELETAR USUARIO

// BUSCA USUARIO
app.get("/user", async (req, res) => {
    const [results] = await pool.query("SELECT * FROM USUARIO");
    res.send(results);
})

// BUSCA POR ID
app.get("/user", async(req, res) =>{
    const {id} = req.params;
    const [results] = await pool.query("SELECT * FROM usuario WHERE id_usuario=?", id);
    res.send(results)
})

// CRIAR USUARIO
app.post("/user", async (req, res) =>{
    try {
        const {body} = req;
        const [results] = await pool.query("INSERT INTO usuario(nome, email, senha, idade) VALUES(?, ?, ? ,?)", 
        [body.nome, body.email, body.senha, body.idade]);

        const [usuarioCriado] = await pool.query("SELECT * FROM usuario WHERE id_usuario=?", results.insertId);

        return res.status(201).json(usuarioCriado);
        
    } catch (error) {
        console.log(error);
    }
})

// ATUALIZAR USUARIO
app.put("/user", async (req, res) => {

})

// DELETAR USUARIO

