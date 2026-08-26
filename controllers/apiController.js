const { dados, gerarNovoId } = require('../data/dataStore');

exports.home = (req, res) => {
    res.json({
        mensagem: 'API funcionando corretamente!'
    });
};

exports.listarUsuarios = (req, res) => {
    res.status(200).json(dados);
};

exports.cadastrarUsuario = (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: 'Nome e e-mail são obrigatórios'
        });
    }

    const novoUsuario = {
        id: gerarNovoId(),
        nome,
        email
    };

    dados.push(novoUsuario);

    res.status(201).json({
        data: novoUsuario
    });
};

exports.buscarUsuarioPorId = (req, res) => {
    const id = Number(req.params.id);

    const usuario = dados.find(usuario => usuario.id === id);

    if (!usuario) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    res.status(200).json(usuario);
};

exports.atualizarUsuario = (req, res) => {
    const id = Number(req.params.id);
    const indice = dados.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    const { nome, email } = req.body;

    dados[indice] = {
        id: id,
        nome: nome,
        email: email
    };

    res.status(200).json(dados[indice]);
};

exports.excluirUsuario = (req, res) => {
    const id = Number(req.params.id);
    const indice = dados.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    dados.splice(indice, 1);

    res.status(200).json({
        mensagem: 'Usuário excluído com sucesso'
    });
};