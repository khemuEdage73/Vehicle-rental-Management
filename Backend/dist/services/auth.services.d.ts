interface RegisterData {
    name: string;
    email: string;
    phone: string;
    password: string;
}
export declare const registerUser: (data: RegisterData) => Promise<{
    id: import("mongoose").Types.ObjectId;
    name: String;
    email: String;
    phone: String;
    role: "user" | "admin";
    status: "active" | "inactive";
}>;
export {};
//# sourceMappingURL=auth.services.d.ts.map