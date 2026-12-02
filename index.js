// XEN GAMES matchmaking server (PeerJS signaling) for Render.
// Players use this server only to find each other by room code. Game data goes player to player.
const express = require('express');
const { ExpressPeerServer } = require('peer');

const app = express();
app.get('/', (req, res) => res.send('XEN GAMES peer server is running.'));

const port = process.env.PORT || 9000;
const server = app.listen(port, () => console.log('Listening on port ' + port));

const peerServer = ExpressPeerServer(server, { path: '/', allow_discovery: false });
app.use('/peerjs', peerServer);

peerServer.on('connection', client => console.log('Connected: ' + client.getId()));
peerServer.on('disconnect', client => console.log('Left: ' + client.getId()));
