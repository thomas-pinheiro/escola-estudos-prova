import { AppError } from "../utils/appError.js";
export class AlunosService {
    constructor(alunosRepo) {
        this.repo = alunosRepo;
    }

    async criar({ nome, email }) {
        const alunoExistente = await this.repo.buscarPorEmail(email);
        if (alunoExistente) throw new AppError("aluno já cadastrado", 409);
        return this.repo.criar({ nome, email });
    }
}