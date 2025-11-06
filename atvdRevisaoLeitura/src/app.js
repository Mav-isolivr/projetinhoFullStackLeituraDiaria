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
app.use(express.json());
app.use(cors());


// BUSCAR/ID, CRIAR, ATUALIZAR E DELETAR USUARIO

// BUSCA USUARIO
app.get("/user", async (req, res) => {
    const [results] = await pool.query("SELECT * FROM USUARIO");
    res.send(results);
});

// BUSCA POR ID
app.get("/user/:id", async(req, res) =>{
    const {id} = req.params;
    const [results] = await pool.query("SELECT * FROM usuario WHERE id_usuario=?", id);
    res.send(results)
});

// CRIAR USUARIO
app.post("/user", async (req, res) =>{
    try {
        const {body} = req;
        const [results] = await pool.query("INSERT INTO usuario(nome, email, senha, idade) VALUES(?, ?, ? ,?)", 
        [body.nome, body.email, body.senha, body.idade]);

        const [usuarioCriado] = await pool.query("SELECT * FROM usuario WHERE id_usuario=?", results.insertId);

        return res.status(201).json({message: "Usuário criado com sucerro!"}, usuarioCriado);
        
    } catch (error) {
        console.log(error);
        return res.status(404).json({message: "Erro ao tentar criar usuário"}, error)
    }
});

// ATUALIZAR USUARIO
app.put("/user/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const {body} = req;
        const [results] = await pool.query("UPDATE usuario SET `nome`=?, `email`=?, `senha`=? WHERE id_usuario=?", [body.nome, body.email, body.senha, id]);
        res.status(200).send("Usuário atualizado com sucesso!", results)
    } catch (error) {
        console.log(error);
    }
});

// DELETAR USUARIO
app.delete("/user/:id", async (req, res) =>{
    try {
        const {id} = req.params;
        const [results] = await pool.query("DELETE FROM usuario WHERE id_usuario=?", id);
        res.status(200).send("Usuario deletado com sucesso", results);

    } catch (error) {
        console.log(error);
    }
});

// LOGIN DE USUÁRIO
app.post("/loginUser", async(req,res) =>{
    try {
        console.log("Body recebido:", req.body);
        const {body} = req;
        const [usuario] = await pool.query("SELECT * FROM usuario WHERE email=? and senha=?", 
            [ body.email, body.senha]
        );

        if(usuario.length > 0){ //VERIFICAR PQ O REQUERIMENTO NÃO PASSA 
            return res.status(200).json({
                message: "Usuário logado com sucesso!",
                dados: usuario,
            })
        }   
    } catch (error) {
        console.log(error)
        return res.status(404).send("Não foi possível conectar a sua conta, email ou senha incorretos, verifique novamente os dados")
        
    }
})

// REGISTRAR LIVRO
app.post("/registrar", async (req, res) => {
  try {
    const { body } = req;
    const [results] = await pool.query(
      "INSERT INTO  registroLivro(titulo, autor, genero,total_pag, tempo_leitura, nota, resenha) VALUES (?,?,?,?,?,?,?)",
      [body.titulo, body.autor, body.genero, body.total_pag, body.tempo_leitura , body.nota , body.resenha]
    );

    const [registroCriado] = await pool.query(
      "Select * from registroLivro WHERE id_registro=?",
      results.insertId
    );

    return res.status(201).json({message:"Registro criado com sucesso"},registroCriado);
  } catch (error) {
    console.log(error);
  }
});

// FILTRAR LIVRO
app.get("/filtrar", async(req, res) =>{

})

app.listen(3000, () => {
    console.log(`Servidor rodando na porta: 3000`);
  });


