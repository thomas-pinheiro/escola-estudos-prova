import { prisma } from "../config/database.js";
export class TurmasRepositoryPrisma {
    async listarTodos() {
        return prisma.turma.findMany({
            include: { curso: true }, orderBy: {
                id: "asc"
            }
        });
    }
    async buscarPorCodigoSemestre(codigo, semestre) {
        return prisma.turma.findUnique({ where: { codigo_semestre: { codigo, semestre } } });
    }
    async buscarPorId(id) {
        return prisma.turma.findUnique({ where: { id }, include: { curso: true } });
    }
    async criar(dados) {
        return prisma.turma.create({
            data: dados, include: { curso: true }
        });
    }
}