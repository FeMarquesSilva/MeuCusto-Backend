import { usuarioRepository } from "../repositories/UsuarioRepository";

interface CreateUsuarioDTO {
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
}

export class UsuarioService {

    async create(data: CreateUsuarioDTO) {

        const usuario = usuarioRepository.create(data);

        await usuarioRepository.save(usuario);

        return usuario;
    }

}