// API Routes for Todo App
// Surgical: Only defines HTTP handlers, delegates to storage
import { Router } from "express";
import { storage } from "./storage.js";
const router = Router();
// Error helper
function sendError(res, status, error) {
    res.status(status).json({ error });
}
// Validation helpers
function validateTodoInput(body) {
    return typeof body === "object" && body !== null && "title" in body && typeof body.title === "string";
}
function validateTodoUpdate(body) {
    if (typeof body !== "object" || body === null)
        return false;
    const b = body;
    if ("title" in b && typeof b.title !== "string")
        return false;
    if ("completed" in b && typeof b.completed !== "boolean")
        return false;
    return true;
}
// GET /api/todos
router.get("/todos", (_req, res) => {
    try {
        const todos = storage.getAll();
        res.json({ data: todos });
    }
    catch {
        sendError(res, 500, { code: "INTERNAL_ERROR" });
    }
});
// POST /api/todos
router.post("/todos", (req, res) => {
    try {
        if (!validateTodoInput(req.body)) {
            return sendError(res, 400, { code: "VALIDATION_ERROR", field: "title", message: "Title is required and must be a string" });
        }
        const result = storage.create(req.body);
        if ("error" in result) {
            return sendError(res, 400, result.error);
        }
        res.status(201).json({ data: result });
    }
    catch {
        sendError(res, 500, { code: "INTERNAL_ERROR" });
    }
});
// PATCH /api/todos/:id
router.patch("/todos/:id", (req, res) => {
    try {
        if (!validateTodoUpdate(req.body)) {
            return sendError(res, 400, { code: "VALIDATION_ERROR", message: "Invalid update payload" });
        }
        const result = storage.update(req.params.id, req.body);
        if ("error" in result) {
            const status = result.error.code === "NOT_FOUND" ? 404 : 400;
            return sendError(res, status, result.error);
        }
        res.json({ data: result });
    }
    catch {
        sendError(res, 500, { code: "INTERNAL_ERROR" });
    }
});
// DELETE /api/todos/:id
router.delete("/todos/:id", (req, res) => {
    try {
        const result = storage.delete(req.params.id);
        if ("error" in result) {
            return sendError(res, 404, result.error);
        }
        res.json({ data: result });
    }
    catch {
        sendError(res, 500, { code: "INTERNAL_ERROR" });
    }
});
export default router;
//# sourceMappingURL=routes.js.map