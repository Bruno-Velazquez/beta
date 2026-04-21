"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const usuarios_1 = require("./routes/usuarios");
function createApp() {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.use(express_1.default.static(path_1.default.join(process.cwd(), "public")));
    app.get("/health", (_req, res) => res.json({ ok: true }));
    app.use("/api/usuarios", usuarios_1.usuariosRouter);
    return app;
}
//# sourceMappingURL=app.js.map