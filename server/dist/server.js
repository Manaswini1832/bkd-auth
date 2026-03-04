"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const PORT = 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.post("/api/register", (req, res) => {
    const { email, password } = req.body;
    if (email && password)
        return res.json({ message: "Success" });
    return res.json({ message: "Failed" });
});
app.get("/api/test", (req, res) => {
    res.json({ message: "Backend connected" });
});
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
//# sourceMappingURL=server.js.map