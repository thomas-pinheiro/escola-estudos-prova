import { prisma } from "../config/database.js";
export class MatriculasRepositoryPrisma {
    async buscarPorAlunoTurma(alunoId, turmaId) {
        return prisma.matricula.findUnique({
            where: { alunoId_turmaId: { alunoId, turmaId } }
        });
    }

    async contarPorTurma(turmaId) {
        return prisma.matricula.count({ where: { turmaId } });
    }

    async criar(dados) {
        return prisma.matricula.create({
            data: dados, include: {
                aluno:
                    true, turma: true
            }
        });
    }
}