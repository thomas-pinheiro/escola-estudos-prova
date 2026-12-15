export class MatriculasController {
    constructor(service) {
        this.service = service; // DI: recebe o service
        for (const m of ["inscrever"]) this[m] = this[m].bind(this);
    }
    async inscrever(req, res, next) {
        try {
            res.status(201).json(await
                this.service.inscrever(req.body));
        } catch (e) { next(e); }
    }
}