import { Request, Response } from "express";
import { UsuarioService } from "../services/UsuarioService";

export class UsuarioController {

    async create(req: Request, res: Response) {

        const service = new UsuarioService();

        const usuario = await service.create(req.body);

        return res.status(201).json(usuario);

    }

}