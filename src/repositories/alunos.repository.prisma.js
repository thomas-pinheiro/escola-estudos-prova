import { prisma } from "../config/database.js";
export class AlunosRepositoryPrisma {
    async buscarPorId(id) {
        return prisma.aluno.findUnique({ where: { id } });
    }

    async buscarPorEmail(email) {
        return prisma.aluno.findUnique({ where: { email } });
    }

    async buscarPorMatricula(matricula) {
        return prisma.aluno.findUnique({ where: { matricula } });
    }

    async criar(dados) {
        return prisma.aluno.create({
            data: dados, matricula: []
        });
    }
}