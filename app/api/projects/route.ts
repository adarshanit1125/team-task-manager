import { connectDB } from "@/lib/db";
import Project from "@/lib/models/Project";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";


// ✅ CREATE PROJECT (ADMIN ONLY)
export async function POST(req: any) {
    try {
        await connectDB();

        const authHeader = req.headers.get("authorization");
        if (!authHeader) {
            return NextResponse.json({ error: "No token provided" }, { status: 401 });
        }

        const token = authHeader.split(" ")[1];
        const user: any = verifyToken(token);

        if (user.role !== "admin") {
            return NextResponse.json(
                { error: "Only admin can create project" },
                { status: 403 }
            );
        }

        const { name, description } = await req.json();

        const project = await Project.create({
            name,
            description,
            createdBy: user.id,
            members: [user.id],
        });

        return NextResponse.json(project);

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}


// ✅ GET PROJECTS (ONLY FOR LOGGED-IN USER)
export async function GET(req: any) {
    try {
        await connectDB();

        const authHeader = req.headers.get("authorization");
        if (!authHeader) {
            return NextResponse.json({ error: "No token" }, { status: 401 });
        }

        const token = authHeader.split(" ")[1];
        const user: any = verifyToken(token);

        // 🔥 Only projects where user is a member
        const projects = await Project.find({
            members: user.id,
        });

        return NextResponse.json(projects);

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}