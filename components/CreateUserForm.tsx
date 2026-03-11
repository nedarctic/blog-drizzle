"use client";

import { useActionState } from "react";
import { CreateUser } from "@/actions/users.actions"
import { array } from "zod";

export default function CreateUserForm() {

    const initialState = {
        success: false,
        error: "",
    }

    const [state, formAction, pending] = useActionState(CreateUser, initialState);

    const data = [
        {
            "origin": "string",
            "code": "invalid_format",
            "format": "email",
            "pattern": "/^(?!\\.)(?!.*\\.\\.)([A-Za-z0-9_'+\\-\\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$/",
            "path": ["email"],
            "message": "Invalid email address"
        },
        {
            "code": "custom",
            "path": ["password"],
            "message": "Password must contain at least one uppercase letter"
        },
        {
            "code": "custom",
            "path": ["password"],
            "message": "Password must contain at least one special character"
        }
    ];

    return (<div className="p-10 w-94 rounded-2xl bg-gray-300">
        <form action={formAction} className="flex flex-col space-y-3 p-6 w-full">
            <div className="flex flex-col items-start">
                <label id="name" className="text-sm text-black font-semibold">Name</label>
                <input name="name" required type="text" placeholder="Name" className="w-full border-2 border-gray-500 rounded-lg text-sm text-black px-4 py-2" />
            </div>
            <div className="flex flex-col items-start">
                <label id="name" className="text-sm text-black font-semibold">Email</label>
                <input name="email" required type="text" placeholder="Name" className="w-full border-2 border-gray-500 rounded-lg text-sm text-black px-4 py-2" />
            </div>
            <div className="flex flex-col items-start">
                <label id="name" className="text-sm text-black font-semibold">Password</label>
                <input name="password" required type="password" placeholder="Name" className="w-full border-2 border-gray-500 rounded-lg text-sm text-black px-4 py-2" />
            </div>

            {state?.error && (<ul className="text-red-600 font-medium text-sm list-disc">
                { typeof state.error === "string" && (<li>{state.error}</li>) }
                { typeof state.error === "object" && (<ul>{state.error.message}</ul>) }
            </ul>)}
            {state?.success && (<p className="text-red-600 font-medium text-sm">User created successfully!</p>)}

            <button className="flex flex-col items-center justify-center bg-black text-white text-md font-bold rounded-full py-2 px-4">{pending ? "Creating user..." : "Add user"}</button>
        </form>
    </div>)
}