const express = require ('express');
const app = express();

app.get('/', (req, res) => {
    res.send('My New App!');
});
//Simulating a Simple API
app.get('/api/heroes', (req, res) => {
    res.send(['Superman', 'Iron Man', 'Batman', 'Hulk',]);
});

//Express Route Parameters

//single
app.get('/api/heroes/:id', (req, res) => {
    res.send(req.params.id);
    });
//multi params
app.get('/api/heroes/:title/:publisher', (req, res) => {
    res.send(req.params);
});
//Query Parameters
app.get('/api/heroes/:title/:publisher', (req, res) => {
    res.send([req.params, req.query]);
});


app.listen(3000, () => console.log('Listen on port 3000'));