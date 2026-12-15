import { criarApp } from "./src/app.js";
const PORT = process.env.PORT || 3000;
criarApp().listen(PORT, () => console.log(`Escola em http://localhost:${PORT}`));