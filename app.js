require('dotenv').config();



const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;


app.get('/', (req, res)=> {
res.send('<H1>CURSO DE EXPRESS.JS vamosss cesarr</H1> ');

});

app.listen(PORT, () =>{
    console.log('server running on port', PORT);
    console.log(`http://localhost:${PORT}`);
})