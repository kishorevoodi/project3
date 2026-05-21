import { getServerSession } from "next-auth/next";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({ adapter: new PrismaPg(process.env.DATABASE_URL) });

const VALID_AVATARS = ["FOX", "PANDA", "TIGER", "WOLF", "CAT", "OWL", "DOLPHIN", "LION"];

export async function PUT(req) {
  try {
    const session = await getServerSession();

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { avatar } = await req.json();

    if (!avatar || !VALID_AVATARS.includes(avatar)) {
      return Response.json(
        { error: "Invalid avatar selection" },
        { status: 400 }
      );
    }

    const user = await prisma.user.update({
      where: { email: session.user.email },
      data: { avatar },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
      },
    });

    return Response.json(user);
  } catch (error) {
    console.error("Error updating avatar:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
