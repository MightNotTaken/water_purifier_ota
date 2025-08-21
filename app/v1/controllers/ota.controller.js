"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var fs_1 = __importDefault(require("fs"));
var path_1 = __importDefault(require("path"));
var localDirectory = path_1.default.resolve(__dirname, "../../../OTA-binaries");
var metadataFile = path_1.default.join(localDirectory, "firmware.jsonp");
// Ensure directory + metadata file exists
if (!fs_1.default.existsSync(localDirectory)) {
    fs_1.default.mkdirSync(localDirectory, { recursive: true });
}
if (!fs_1.default.existsSync(metadataFile)) {
    fs_1.default.writeFileSync(metadataFile, "[]", "utf-8");
}
function readMetadata() {
    try {
        return JSON.parse(fs_1.default.readFileSync(metadataFile, "utf-8"));
    }
    catch (_a) {
        return [];
    }
}
function writeMetadata(data) {
    fs_1.default.writeFileSync(metadataFile, JSON.stringify(data, null, 2), "utf-8");
}
var OTAController = /** @class */ (function () {
    function OTAController() {
    }
    OTAController.prototype.addNewVersion = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, version_1, type_1, description, filePath, metadata, firmware, newFirmware;
            return __generator(this, function (_b) {
                try {
                    _a = req.body, version_1 = _a.version, type_1 = _a.type, description = _a.description, filePath = _a.path;
                    if (!version_1 || !type_1 || !description || !filePath) {
                        return [2 /*return*/, res.status(400).json({
                                message: "missing parameters",
                                expected: ["version", "type", "description", "path"],
                            })];
                    }
                    metadata = readMetadata();
                    firmware = metadata.find(function (f) { return f.version === version_1 && f.type === type_1; });
                    if (firmware) {
                        return [2 /*return*/, res.status(409).json({
                                message: "Duplicate firmware conflict",
                            })];
                    }
                    newFirmware = { version: version_1, type: type_1, description: description, path: filePath };
                    metadata.push(newFirmware);
                    writeMetadata(metadata);
                    return [2 /*return*/, res.status(200).send({
                            message: "Firmware successfully uploaded",
                            data: newFirmware,
                        })];
                }
                catch (error) {
                    res.status(500).send(error);
                }
                return [2 /*return*/];
            });
        });
    };
    OTAController.prototype.download = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, version_2, type_2, metadata, firmware;
            return __generator(this, function (_b) {
                try {
                    _a = req.query, version_2 = _a.version, type_2 = _a.type;
                    if (!version_2 || !type_2) {
                        return [2 /*return*/, res.status(400).json({
                                message: "Missing parameter",
                                expected: ["version", "type"],
                            })];
                    }
                    metadata = readMetadata();
                    firmware = metadata.find(function (f) { return f.version === version_2 && f.type === type_2; });
                    if (firmware && fs_1.default.existsSync(firmware.path)) {
                        return [2 /*return*/, res.status(200).download(firmware.path)];
                    }
                    return [2 /*return*/, res.status(404).json({ message: "Firmware Not found" })];
                }
                catch (error) {
                    res.status(500).send(error);
                }
                return [2 /*return*/];
            });
        });
    };
    OTAController.prototype.remove = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, version_3, type_3, metadata, index, firmware;
            return __generator(this, function (_b) {
                try {
                    _a = req.body, version_3 = _a.version, type_3 = _a.type;
                    if (!version_3 || !type_3) {
                        return [2 /*return*/, res.status(400).json({
                                message: "missing parameters",
                                expected: ["version", "type"],
                            })];
                    }
                    metadata = readMetadata();
                    index = metadata.findIndex(function (f) { return f.version === version_3 && f.type === type_3; });
                    if (index !== -1) {
                        firmware = metadata[index];
                        if (fs_1.default.existsSync(firmware.path)) {
                            fs_1.default.unlinkSync(firmware.path);
                        }
                        metadata.splice(index, 1);
                        writeMetadata(metadata);
                        return [2 /*return*/, res.status(200).json({
                                message: "Ota version removed",
                            })];
                    }
                    return [2 /*return*/, res.status(404).json({ message: "Firmware Not found" })];
                }
                catch (error) {
                    res.status(500).send(error);
                }
                return [2 /*return*/];
            });
        });
    };
    return OTAController;
}());
var OtaController = new OTAController();
exports.default = OtaController;
//# sourceMappingURL=ota.controller.js.map