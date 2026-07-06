import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController";

const router = Router();

const usuarioController = new UsuarioController();

router.post("/", usuarioController.create);

export default router;