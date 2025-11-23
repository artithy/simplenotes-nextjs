import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
    const notes = await prisma.note.findMany();
    return new Response(JSON.stringify(notes || []), { status: 200 });
}


export async function POST(req) {
    try {
        const body = await req.json();
        const { text } = body;

        if (!text) {
            return new Response(JSON.stringify({ error: "Text is required" }), { status: 400 });
        }

        const note = await prisma.note.create({
            data: { text },
        });

        return new Response(JSON.stringify(note), { status: 201 });
    } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ error: "Failed to create note" }), { status: 500 });
    }
}

export async function DELETE(req) {
    try {
        const body = await req.json();
        const { id } = body;

        if (!id) {
            return new Response(JSON.stringify({ error: "ID is required" }), { status: 400 });
        }

        await prisma.note.delete({
            where: { id },
        });

        return new Response(JSON.stringify({ message: "Note deleted" }), { status: 200 });
    } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ error: "Failed to delete note" }), { status: 500 });
    }
}
