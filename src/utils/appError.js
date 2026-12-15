// Um erro que carrega o status HTTP certo. O funil de erros o traduz na resposta.
export class AppError extends Error {
    constructor(mensagem, status = 400) {
        super(mensagem);
        this.name = "AppError";
        this.status = status;
    }
}