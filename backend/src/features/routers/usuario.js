import { Router } from 'express';
import { listarUsuarios, criarUsuario } from '../controllers/usuario.js';

const routes = Router();

routes.get('/', listarUsuarios);
routes.post('/', criarUsuario);

export default routes;