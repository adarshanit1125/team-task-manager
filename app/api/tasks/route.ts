import { connectDB } from "@/lib/db";
import Task from "@/lib/models/Task";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";


// ✅ CREATE TASK
export async function POST(req: any) {
    try {
        await connectDB();

        const authHeader = req.headers.get("authorization");
        if (!authHeader) {
            return NextResponse.json({ error: "No token" }, { status: 401 });
        }

        const token = authHeader.split(" ")[1];
        verifyToken(token);

        const { title, description, projectId, assignedTo } = await req.json();

        const task = await Task.create({
            title,
            description,
            projectId,
            assignedTo,
            status: "todo",
        });

        return NextResponse.json(task);

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}


// ✅ UPDATE TASK STATUS
export async function PATCH(req: any) {
    try {
        await connectDB();

        const { taskId, status } = await req.json();

        const updatedTask = await Task.findByIdAndUpdate(
            taskId,
            { status },
            { new: true }
        );

        return NextResponse.json(updatedTask);

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}


// ✅ GET TASKS (ONLY FOR LOGGED-IN USER)
export async function GET(req: any) {
    try {
        await connectDB();

        const authHeader = req.headers.get("authorization");
        if (!authHeader) {
            return NextResponse.json({ error: "No token" }, { status: 401 });
        }

        const token = authHeader.split(" ")[1];
        const user: any = verifyToken(token);

        // 🔥 Only tasks assigned to this user
        const tasks = await Task.find({
            assignedTo: user.id,
        });

        return NextResponse.json(tasks);

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}