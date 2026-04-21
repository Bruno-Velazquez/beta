"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const Usuario_1 = require("./entities/Usuario");
exports.AppDataSource = new typeorm_1.DataSource({
    type: "sqljs",
    location: "db.sqlite",
    autoSave: true,
    entities: [Usuario_1.Usuario],
    synchronize: true,
    logging: false,
});
//# sourceMappingURL=data-source.js.map