const http = require('http');
const fs = require('fs')
const name = "Filipe"

server = http.createServer((req, res)=>{
    file = fs.readFileSync("./index.html", "utf-8")
    file = file.relplace("{{mudar}}", name)
    res.writeHead(200, { 'Content-Type' : 'text/html'});
    res.end("Servidor no AR!")
})

server.listen(3000, console.log("rodando na 3000"))