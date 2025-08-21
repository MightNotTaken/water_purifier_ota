"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var ota_route_1 = __importDefault(require("./ota.route"));
var routes = express_1.default.Router();
routes.use("/ota", ota_route_1.default);
exports.default = routes;
//# sourceMappingURL=index.js.map