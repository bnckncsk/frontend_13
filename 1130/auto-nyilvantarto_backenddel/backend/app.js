import fs from 'node:fs/promises';
import bodyParser from 'body-parser';
import express from 'express';

const app = express();
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    next();
});

app.get('/autok', async (_req, res) =>{
    const fileContent = await fs.readFile('./data/data.json');
    const autokData = JSON.parse(fileContent);

    res.status(200).json( {autokData} );
});

app.post('/uj-auto', async (req, res) => {
    let fileContent = await fs.readFile('./data/data.json');
    let data = JSON.parse(fileContent);
    const ujAuto = req.body;
    ujAuto.id = data.length > 0 ? Math.max(...data.map(a => a.id)) + 1 : 1;

    data.push(ujAuto)
    
    await fs.writeFile('./data/data.json', JSON.stringify(data, null, 2));

    res.status(201).json({rendszam: ujAuto.rendszam});
});

app.delete('/autok/:id', async (req, res) => {
    const fileContent = await fs.readFile('./data/data.json');
    const autok = JSON.parse(fileContent);

    const id = req.params.id;
    const index = autok.findIndex(auto => auto.id == id);

    if (index === -1){
        return res.status(404).json({message: "Nincs ilyen autó"});
    }

    autok.splice(index, 1);
    await fs.writeFile('./data/data.json', JSON.stringify(autok, null, 2));
    res.status(204).json();
})


app.listen(3000);