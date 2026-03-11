"use server";

import { z, ZodError } from "zod";
import { users } from "@/db/schema";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

// schema for validation
const userSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .refine((val) => /[A-Z]/.test(val), "Password must contain at least one uppercase letter")
        .refine((val) => /[a-z]/.test(val), "Password must contain at least one lowercase letter")
        .refine((val) => /[0-9]/.test(val), "Password must contain at least one number")
        .refine((val) => /[^A-Za-z0-9]/.test(val), "Password must contain at least one special character"),
});

// user form state
export type UserFormState = {
    success?: boolean;
    error?: ZodError | string;
}

export async function CreateUser(prevFormState: UserFormState, formData: FormData): Promise<UserFormState> {

    // 1. validation
    const parsedData = userSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
    });

    if (!parsedData.success) {
        return JSON.parse(parsedData.error.message);
    }

    const data = [{
        "code": "custom",
        "path": ["password"],
        "message": "Password must contain at least one uppercase letter"
    },
    {
        "code": "custom",
        "path": ["password"],
        "message": "Password must contain at least one special character"
    }]

    // 2. mutation

    try {

        // hash pass
        const hashedPassword = await bcrypt.hash(parsedData.data.password, 10);

        await db.insert(users).values({
            name: parsedData.data.name,
            email: parsedData.data.email,
            password: hashedPassword,
        })

        return ({ success: true });
    } catch (error) {
        return ({ error: "An error occurred"});
    }

}