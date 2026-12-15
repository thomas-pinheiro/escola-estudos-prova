const NIVEIS = ["BASICO", "INTERMEDIARIO", "AVANCADO"];
export function validarCurso(req, res, next) {
    const { nome, cargaHoraria, nivel, preco, ativo } = req.body ?? {};
    const erros = [];
    if (typeof nome !== "string" || nome.trim().length < 3) erros.push("nome é obrigatório (mín. 3 caracteres)");
    if (!Number.isInteger(cargaHoraria) || cargaHoraria < 20 || cargaHoraria > 400)
        erros.push("cargaHoraria deve ser inteiro entre 20 e 400");
    if (!NIVEIS.includes(nivel)) erros.push(`nivel deve ser um de: ${NIVEIS.join(", ")}`);
    if (typeof preco !== "number" || preco < 0) erros.push("preco deve ser número ≥ 0");
    if (typeof ativo !== "boolean") erros.push("ativo deve ser true ou false");
    if (erros.length) return res.status(400).json({ erros });
    next();
}

const CODIGO = /^[A-Z]{2,4}-\d{3}$/; // ex.: POO-101
const SEMESTRE = /^\d{4}\.[12]$/; // ex.: 2026.1
export function validarTurma(req, res, next) {
    const { codigo, semestre, vagas, cursoId } = req.body ?? {};
    const erros = [];

    if (typeof codigo !== "string" || !CODIGO.test(codigo)) erros.push("codigo no formato AA-000");

    if (typeof semestre !== "string" || !SEMESTRE.test(semestre)) erros.push("semestre no formato AAAA.N");
    if (!Number.isInteger(vagas) || vagas <= 0) erros.push("vagas deve ser inteiro > 0");
    if (!Number.isInteger(cursoId) || cursoId < 1) erros.push("cursoId inválido");
    if (erros.length) return res.status(400).json({ erros });
    next();
}

export function validarAluno(req, res, next) {
    const { nome, email } = req.body ?? {};
    const erros = [];

    if (typeof nome !== "string" || nome.trim().length < 3) erros.push("nome é obrigatório (mín. 3 caracteres)");
    if (typeof email !== "string" || !email.includes("@")) erros.push("email inválido");
    if (erros.length) return res.status(400).json({ erros });
    next();
}

export function validarMatricula(req, res, next) {
    const { alunoId, turmaId } = req.body ?? {};
    const erros = [];
    if (!Number.isInteger(alunoId) || alunoId < 1) erros.push("alunoId inválido");
    if (!Number.isInteger(turmaId) || turmaId < 1) erros.push("turmaId inválido");
    if (erros.length) return res.status(400).json({ erros });
    next();
}