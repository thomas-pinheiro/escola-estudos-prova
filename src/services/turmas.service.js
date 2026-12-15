import { AppError } from "../utils/appError.js";
export class TurmasService {
    constructor(turmasRepository, cursosRepository) {
        this.repository = turmasRepository;
        this.cursosRepository = cursosRepository;
    }
    async listar() { return this.repository.listarTodos(); }
    async criar(dados) {
        const curso = await this.cursosRepository.buscarPorId(dados.cursoId);
        if (!curso) throw new AppError("curso inexistente", 404); // regra do 1-N
        if (await this.repository.buscarPorCodigoSemestre(dados.codigo, dados.semestre))
            throw new AppError("já existe turma com esse código neste semestre", 409);
        return this.repository.criar(dados);
    }
}