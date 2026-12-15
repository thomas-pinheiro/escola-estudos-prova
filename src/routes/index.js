import { Router } from "express";
import { CursosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { CursosService } from "../services/cursos.service.js";
import { CursosController } from "../controllers/cursos.controller.js";

import { TurmasRepositoryPrisma } from "../repositories/turmas.repository.prisma.js";
import { TurmasService } from "../services/turmas.service.js";
import { TurmasController } from "../controllers/turmas.controller.js";

import { validarCurso, validarTurma } from "../middlewares/validacao.middleware.js";
export function criarRotas() {
    // A CADEIA (injeção de dependência): repository → service → controller.
    const cursosRepo = new CursosRepositoryPrisma();
    const cursosService = new CursosService(cursosRepo);
    const cursos = new CursosController(cursosService);

    const turmasRepo = new TurmasRepositoryPrisma();
    const turmasService = new TurmasService(turmasRepo, cursosRepo); // injeta os dois
    const turmas = new TurmasController(turmasService);

    const router = Router();
    router.get("/api/cursos", cursos.listar);
    router.post("/api/cursos", validarCurso, cursos.criar); // validação ANTES do controller
    
    router.get("/api/turmas", turmas.listar);
    router.post("/api/turmas", validarTurma, turmas.criar);
    
    router.get("/", (req, res) => res.redirect("/turmas"));
    router.get("/turmas", turmas.pagina); // a TELA (sem /api)
    return router;
}