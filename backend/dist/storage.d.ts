import { Todo, TodoInput, TodoUpdate } from "@todo/shared";
export declare const storage: {
    getAll(): Todo[];
    create(input: TodoInput): Todo | {
        error: {
            code: "VALIDATION_ERROR";
            field: "title";
        };
    };
    update(id: string, updates: TodoUpdate): Todo | {
        error: {
            code: "VALIDATION_ERROR" | "NOT_FOUND";
            field?: string;
        };
    };
    delete(id: string): {
        success: true;
    } | {
        error: {
            code: "NOT_FOUND";
        };
    };
    clear(): void;
};
//# sourceMappingURL=storage.d.ts.map