// servir-site.js — mini servidor de arquivos estáticos para a pasta `out/`.
// Sem dependências: usa apenas o http e fs do Node.
// É ele que o atalho ABRIR_SITE.bat chama ao ser executado.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORTA = process.env.PORT || 8080;
const RAIZ = path.join(__dirname, "out");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".map": "application/json",
};

// Converte a URL em caminho de arquivo dentro de out/, com as regras do
// Next.js: /catalogo -> catalogo.html, /catalogo/x -> catalogo/x.html.
function resolver(caminho) {
  const alvo = path.normalize(path.join(RAIZ, caminho));
  // Previne tentativa de sair da pasta out/ (segurança).
  if (!alvo.startsWith(RAIZ)) return null;
  return alvo;
}

const server = http.createServer((req, res) => {
  let caminho;
  try {
    caminho = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch {
    res.writeHead(400);
    return res.end("URL inválida");
  }

  if (caminho.endsWith("/")) caminho += "index.html";
  else if (path.extname(caminho) === "") caminho += ".html";

  const arquivo = resolver(caminho);
  if (!arquivo) {
    res.writeHead(403);
    return res.end("Acesso negado");
  }

  fs.readFile(arquivo, (err, dados) => {
    if (err) {
      // Página não encontrada: usa o 404.html que o Next gerou.
      const notFound = path.join(RAIZ, "404.html");
      return fs.readFile(notFound, (e2, corpo) => {
        if (e2) {
          res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          return res.end("404 — Página não encontrada");
        }
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        res.end(corpo);
      });
    }
    const tipo =
      MIME[path.extname(arquivo).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": tipo });
    res.end(dados);
  });
});

server.listen(PORTA, () => {
  console.log("==============================================");
  console.log("  ✔ Site Party Room no ar!");
  console.log("  Abra no navegador: http://localhost:" + PORTA);
  console.log("  Pasta servida: " + RAIZ);
  console.log("  Feche esta janela para parar o site.");
  console.log("==============================================");
});
