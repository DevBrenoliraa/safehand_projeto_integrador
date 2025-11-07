import { usuarioModel } from "../models/usuario.js";

export const listarUsuarios = async (req, res, next) => {
    try {
        const usuarios = await usuarioModel.findAll({
            attributes: [id, nome, data_nascimento, email, nickname, senha],
            order: [['id', 'ASC']]
        });

        res.status(200).json({
            sucesse: true,
            statusCode: 200,
            message: 'lista de usuarios',
            usuarios: usuarios
        });
    } catch (error) {
        next(error)
    };
};

export const criarUsuario = async (req, res, next) => {
    const {nome, data_nascimento, email, nickname, senha, verifica_senha} = req.body;
    try {
        if(!nome || !data_nascimento || !email || !nickname || !senha || !verifica_senha){
            const err = new Error('todos os campos sao obrigatorios');
            err.statusCode = 400;
            throw err
        };

        if(senha !== verifica_senha){
            const err = new Error('o campo senha tem que ser igual ao campo verifica_senha');
            err.statusCode = 422;
            throw err
        }

        const usuarioCriado = await usuarioModel.findOne({ where: {email}});

        if(usuarioCriado){
            const err = new Error('todos os campos sao obrigatorios');
            err.statusCode = 400;
            throw err
        };

        const novoUsuario = await usuarioModel.create({
            nome, 
            data_nascimento, 
            email, 
            nickname, 
            senha
        });

        res.status(201).json({
            sucesse: true,
            statusCode: 201,
            message: 'usuario cadastrado',
            usuario: novoUsuario
        });
    } catch (error) {
        next(error)
    }
};
