import { connectToDatabase as connectDb } from "@/lib/db";
import Task from "@/models/Task";

export async function POST(request) {
    await connectDb();
    const body = await request.json();
    const {userId,title,description,dueDate}=body;
    if(!userId || !title || !description || !dueDate){
        return new Response(JSON.stringify({error:"Missing required fields"}),{status:400});
    }
    try {
        const task = await Task.create({ userId, title, description, dueDate });
        return new Response(JSON.stringify(task), { status: 201 });
    } catch (error) {
        return new Response(JSON.stringify({ error: "Failed to create task" }), { status: 500 });
    }
}

export async function GET(request) {
    try {
        await connectDb();
        const {searchParams} = new URL(request.url);
        const userId = searchParams.get("userId");      
        if(!userId){
            return new Response(JSON.stringify({error:"Missing userId"}),{status:400});
        }

        const tasks = await Task.find({userId}).sort({createdAt:-1});
        return new Response(JSON.stringify(tasks),{status:200});
    } catch (error) {
        console.error("GET tasks error:", error);
        return new Response(JSON.stringify({ error: "Failed to fetch tasks" }), { status: 500 });
    }
}
