import { AppError } from "../utils/appError.js";
export class MatriculasService {
    constructor(matriculasRepo, alunosRepo, turmasRepo) {
        this.repo = matriculasRepo; this.alunosRepo = alunosRepo; this.turmasRepo = turmasRepo;
    }
    async inscrever({ alunoId, turmaId }) {
        const aluno = await this.alunosRepo.buscarPorId(alunoId);
        if (!aluno) throw new AppError("aluno não encontrado", 404);
        const turma = await this.turmasRepo.buscarPorId(turmaId); // adicione buscarPorId ao repo de turma
        if (!turma) throw new AppError("turma não encontrada", 404);
        if (await this.repo.buscarPorAlunoTurma(alunoId, turmaId))
            throw new AppError("aluno já matriculado nesta turma", 409); // duplicidade
        const inscritos = await this.repo.contarPorTurma(turmaId);
        if (inscritos >= turma.vagas) throw new AppError("turma sem vagas", 422); //
        capacidade
        return this.repo.criar({ alunoId, turmaId });
    }
}