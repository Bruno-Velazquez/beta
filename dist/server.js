"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const app_1 = require("./app");
const PORT = Number(process.env.PORT ?? 3000);
async function main() {
    await data_source_1.AppDataSource.initialize();
    const app = (0, app_1.createApp)();
    app.listen(PORT, () => {
        // eslint-disable-next-line no-console
        console.log(`API escuchando en http://localhost:${PORT}`);
    });
}
main().catch((err) => {
    // eslint-disable-next-line no-console
    console.error("Error iniciando servidor:", err);
    process.exit(1);
});
//# sourceMappingURL=server.js.map