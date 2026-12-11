const express = require('express');
const https = require('https');
const app = express();
function allTodos() {
  return [
    { id: 1, name: 'Finished writing a blogpost' },
    { id: 2, name: 'Get pizza for dinner' },
    { id: 3, name: 'Wake up at 7:30am' }
  ];
}
app.get('/', (req, res) => res.send({ date: new Date(), msg: 'Greetings!' }));
app.get('/todo', (req, res) => res.send(allTodos()));
app.get('/todo/:id', (req, res) => res.send(allTodos().find(t => t.id === Math.abs(req.params.id))));
app.get('/joke', (req, res) => {
  https.get('https://api.chucknorris.io/jokes/random', response => {
    let data = '';
    response.on('data', chunk => { data += chunk; });
    response.on('end', () => res.send(data));
  }).on('error', () => res.status(502).send({ error: 'Joke service unavailable' }));
});
if (require.main === module) app.listen(3000, () => console.log('Listening on port => 3000'));
module.exports = app;
