import express from "express"
import personagens from "./src/data/personagens.js"

const app = express();
app.use(express.json());

const serverPort = 3000;

app.get("/", (req, res) => {
res.send("Servidor funcionando...");
})

app.listen(3000, () => {
    console.log(`Bem vindo ao servidor do Mundo do Senhor dos Anéis em http://localhost:3000`);
});

app.get("/personagens", (req, res) => {
res.json(personagens)
})

app.get("/personagens/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

    if(personagem) {
    res.status(200).json(personagem);
    } else {
        res.status(404).json({
            mensagem: "Personagem nao encontrado!"
        })

    }
})

app.get ( "/personagens/nome/:nome", (req, res) => {
  let nome = req.params.nome;
    nome = nome.toLowerCase();

    const nomesFiltrados = personagens.filter(p => p.nome.toLowerCase().includes(nome));

if(nomesFiltrados) {
    res.status(200).json(nomesFiltrados);
} else {
    res.status(404).json({
        mensagem: "personagem não encontrado!"
    })
}
 })

 app.get ( "/personagens/raca/:raca", (req, res) => {
  let raca = req.params.raca;
    raca = raca.toLowerCase();

    const racasFiltradas = personagens.filter(p => p.raca.toLowerCase().includes(raca));

if(racasFiltradas) {
    res.status(200).json(racasFiltradas);
} else {
    res.status(404).json({
        mensagem: "Raça não encontrado!"
    })
}
 })
  
app.get("/personagens/vivos/sim", (req, res) => {
    const personagensVivos = personagens.filter(p => p.vivo === true);

    if(personagensVivos) {
        res.status(200).json(personagensVivos);
    } else {
        res.status(404).json({
            mensagem: "Não há personagens vivos!"
        })
    }
    }
)

app.listen(serverPort, () => {
console.log("Servidor esta rodando...")

});
