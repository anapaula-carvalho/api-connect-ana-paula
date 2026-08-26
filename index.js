const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

const apiRoutes = require('./routes/apiRoutes');

app.use('/api', apiRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});