import { Router } from "express"
import { mostraListaUsuarios, mostraPaginaCriacaoUsuario, criarUsuario, deletarUsuario, mostrarPaginaEdicaoUsuario, editarUsuario, exportarUsuariosCSV } from "../controller/users-controller.js";

const usersRouter = Router();

const respostaPadrao = (req, res) => { res.send("FUNCIONA") };

usersRouter.get('/lista',  mostraListaUsuarios);

// montar o formulario (visualizar a tela onde vai ser preenchido)
usersRouter.get('/criar',  mostraPaginaCriacaoUsuario);
// receber os dados e processar
usersRouter.post('/criar', criarUsuario);

usersRouter.get('/editar/:id',   mostrarPaginaEdicaoUsuario);
usersRouter.post('/editar/:id',  editarUsuario);

usersRouter.post('/deletar/:id', deletarUsuario);

usersRouter.get('/exportar', exportarUsuariosCSV);

export  { usersRouter }