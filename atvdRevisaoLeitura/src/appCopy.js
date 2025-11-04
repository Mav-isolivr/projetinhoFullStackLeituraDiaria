import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
const pool = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "senai",
  database: "leitura",
});

const app = express();
app.use(express.json());
app.use(cors());

// USUARIOS
app.get("/usuario", async (req, res) => {
  const [results] = await pool.query("SELECT * FROM usuario");
  res.send(results);
});

app.get("/usuario/:id", async (req, res) => {
  const { id } = req.params;
  const [results] = await pool.query(
    "SELECT * FROM usuario WHERE id_usuario=?",
    id
  );
  res.send(results);
});

app.post("/usuario", async (req, res) => {
  try {
    const { body } = req;
    const [results] = await pool.query(
      "INSERT INTO usuario (nome,email,senha,idade) VALUES (?,?,?,?)",
      [body.nome, body.email, body.senha, body.idade]
    );

    const [usuarioCriado] = await pool.query(
      "Select * from usuario WHERE id_usuario=?",
      results.insertId
    );

    return res.status(201).json(usuarioCriado);
  } catch (error) {
    console.log(error);
  }
});

app.delete("/usuario/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await pool.query(
      "DELETE FROM usuario WHERE id_usuario=?",
      id
    );
    res.status(200).send("Usuário deletado!", results);
  } catch (error) {
    console.log(error);
  }
});

app.put("/usuario/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;
    const [results] = await pool.query(
      "UPDATE usuario SET `nome` = ?, `senha` = ? WHERE id_usuario = ?; ",
      [body.nome, body.idade, id]
    );
    res.status(200).send("Usuario atualizado", results);
  } catch (error) {
    console.log(error);
  }
});

// REGISTRO E LOGIN
app.post("/registrar", async (req, res) => {
  try {
    const { body } = req;
    const [results] = await pool.query(
      "INSERT INTO usuario (nome, email, senha,idade) VALUES (?,?,?,?)",
      [body.nome, body.email, body.senha, body.idade]
    );

    const [usuarioCriado] = await pool.query(
      "Select * from usuario WHERE id_usuario=?",
      results.insertId
    );

    return res.status(201).json(usuarioCriado);
  } catch (error) {
    console.log(error);
  }
});

/* LOGIN */ 
app.post("/login", async (req, res) => {
  try {
    const { body } = req;

    const [usuario] = await pool.query(
      "Select * from usuario WHERE email=? and senha=?",
      [body.email, body.senha]
    );

    if (usuario.length > 0) {
      return res.status(200).json({
        message: "Usuario logado",
        dados: usuario,
      });
    } else {
      return res.status(404).send("Email ou senha errados!");
    }
  } catch (error) {
    console.log(error);
  }
});

// Registro Livro
app.get("/registroLivro", async (req, res) => {
  const { query } = req;
  const pagina = Number(query.pagina) - 1;
  const quantidade = Number(query.quantidade);
  const offset = pagina * quantidade;

  const [results] = await pool.query(
    `
    INSERT INTO
    registroLivro.titulo,
    registroLivro.autor,
    registroLivro.genero,
    registroLivro.total_pag,
    registroLivro.tempo_leitura,
    registroLivro.nota,
    registroLivro.resenha,
    LIMIT ?
    OFFSET ?
    ;     `,
    [quantidade, offset]
  );
  res.send(results);
});

// Cadastro de receitas
app.post("/receita", async (req, res) => {
  try {
    const { body } = req;
    const [results] = await pool.query(
      "INSERT INTO receita(categoria, preparo, cozimento, rendimento, data_post) VALUES (?, ?, ?, ?, ?)",
      [
        body.categoria,
        body.preparo,
        body.cozimento,
        body.rendimento,
        body.data_post,
      ]
    );
    const [receitaCriado] = await pool.query(
      "SELECT * FROM receita WHERE id_receita=?",
      results.insertId
    );
    res.status(201).json(receitaCriado);
  } catch (error) {
    console.log(error);
  }
});

//FAVORITOS
// app.get("/favorito", async (req, res) => {
//   try {
//     const [results] = await pool.query("SELECT * FROM favorito");
//     res.send(results);
//   } catch (error) {
//     console.log(error);
//   }
// });

// app.post("/favorito", async (req, res) => {
//   try {
//     const { body } = req;
//     const [results] = await pool.query(
//       "INSERT INTO favorito(receita_id, user_id) VALUES(?, ?)",
//       [body.receita_id, body.user_id]
//     );
//     const [favoritoCriado] = await pool.query(
//       "SELECT * FROM favorito WHERE receita_id=? and user_id=?",
//      [body.receita_id, body.user_id]
//     );
//     res.status(201).json(favoritoCriado);
//   } catch (error) {
//     console.log(error);
//   }
// });

app.listen(3000, () => {
  console.log(`Servidor rodando na porta: 3000`);
});