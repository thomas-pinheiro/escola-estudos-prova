import { AppError } from "../utils/appError.js";
export class CursosService {
    constructor(repository) { this.repository = repository; } // DI: recebe o repository
    async listar() { return this.repository.listarTodos(); }
    async criar(dados) {
        // Regra 1 — nome único (depende do estado: pergunta ao repo). Conflito → 409.
        if (await this.repository.buscarPorNome(dados.nome))
            throw new AppError("já existe um curso com esse nome", 409);
        // Regra 2 — curso ativo não pode ter preço 0. Entidade inválida → 422.
        if (dados.ativo && dados.preco === 0)
            throw new AppError("curso ativo não pode ter preço zero", 422);
        return this.repository.criar(dados);
    }
}