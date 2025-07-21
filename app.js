const express = require('express');
const app = express();
const port = 3333;


app.get('/', (req, res) => {
  res.send('Pagina principal');
});

app.listen(port, () => {
  console.log(`Web corriendo en http://localhost:${port}`);
});