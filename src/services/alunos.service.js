import { AppError } from "../utils/appError.js";
export class AlunosService {
    constructor(alunosRepo) {
        this.repo = alunosRepo;
    }

    async criar({ nome, email }) {
        const alunoExistente = await this.repo.buscarPorEmail(email);
        if (alunoExistente) throw new AppError("aluno já cadastrado", 409);
        const matricula = await this.gerarMatricula();
        return this.repo.criar({ nome, email, matricula });
    }

    async gerarMatricula() {
        const ano = new Date().getFullYear();
        let matricula;
        do {
            const sequencial = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
            matricula = `${ano}${sequencial}`;
        } while (await this.repo.buscarPorMatricula(matricula));
        return matricula;
    }
}