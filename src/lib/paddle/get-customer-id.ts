import prisma from "@/lib/db/prisma";
import { auth } from "../auth/auth";

export async function getCustomerId() {
    const session = await auth();
    const user = await prisma.user.findUnique({
        where: { id: session?.user?.id },
    });
    return user?.paddleId;
}