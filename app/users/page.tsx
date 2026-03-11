import { users } from "@/db/schema";
import { db } from "@/lib/db";
import CreateUserForm from "@/components/CreateUserForm"

async function getUsers() {

    try {
        return await db.select().from(users);

    } catch (error) {
        console.error("an error occurred", error)
        return (error instanceof Error ? error.message : "an error occurred")
    }
}

export default async function UsersPage() {

    const users = await getUsers();

    if (typeof users === "string") {
        return (
            <div className="bg-white h-screen w-full p-10 space-y-2 flex flex-col justify-center items-center">
                <p className="text-xl text-black font-bold">An error occurred. Users were not found. {users}</p>
            </div>
        )
    }

    return (<div className="bg-white h-screen w-full p-10 space-y-2 flex flex-col justify-center items-center">
        <p className="text-xl text-black font-bold">Users</p>
        <ul className="text-sm text-black font-normal list-disc">{

            users.map((user, index) => (
                <li key={index} className="text-black tex-md font-normal">{user.password}</li>
            ))}

        </ul>

        <CreateUserForm />
    </div>)
}