const path = require('path');
const express = require('express');
const http = require('http');
const { ExpressPeerServer } = require('peer');

const app = express();
const server = http.createServer(app);

// Sinalização: apresenta os jogadores entre si. A partida roda no aparelho do anfitrião.
app.use('/sinal', ExpressPeerServer(server, { path: '/', proxied: true }));
app.use(express.static(path.join(__dirname, 'public')));

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`BODYTATICAL em http://localhost:${port}`));
