// In-memory storage for Todo App
// Surgical: Only this file manages data persistence
import { v4 as uuidv4 } from "uuid";
const todos = new Map();
function nowISO() {
    return new Date().toISOString();
}
function validateTitle(title) {
    return typeof title === "string" && title.trim().length > 0 && title.trim().length <= 200;
}
function sanitizeTitle(title) {
    return title.trim().slice(0, 200);
}
export const storage = {
    // GET /api/todos
    getAll() {
        return Array.from(todos.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    },
    // POST /api/todos
    create(input) {
        if (!validateTitle(input.title)) {
            return { error: { code: "VALIDATION_ERROR", field: "title" } };
        }
        const now = nowISO();
        const todo = {
            id: uuidv4(),
            title: sanitizeTitle(input.title),
            completed: false,
            createdAt: now,
            updatedAt: now,
        };
        todos.set(todo.id, todo);
        return todo;
    },
    // PATCH /api/todos/:id
    update(id, updates) {
        const todo = todos.get(id);
        if (!todo) {
            return { error: { code: "NOT_FOUND" } };
        }
        if (updates.title !== undefined && !validateTitle(updates.title)) {
            return { error: { code: "VALIDATION_ERROR", field: "title" } };
        }
        const updated = {
            ...todo,
            ...updates,
            title: updates.title !== undefined ? sanitizeTitle(updates.title) : todo.title,
            updatedAt: nowISO(),
        };
        todos.set(id, updated);
        return updated;
    },
    // DELETE /api/todos/:id
    delete(id) {
        if (!todos.has(id)) {
            return { error: { code: "NOT_FOUND" } };
        }
        todos.delete(id);
        return { success: true };
    },
    // For testing
    clear() {
        todos.clear();
    },
};
//# sourceMappingURL=storage.js.map