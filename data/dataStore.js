const dados = require('./dados.json');

function gerarNovoId() {
    if (dados.length === 0) {
        return 1;
    }

    return Math.max(...dados.map(usuario => usuario.id)) + 1;
}

module.exports = {
    dados,
    gerarNovoId
};