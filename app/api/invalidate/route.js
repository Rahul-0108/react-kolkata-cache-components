import { revalidateTag } from "next/cache";

export async function GET() {
    // revalidatePath("/");
    revalidateTag("get-random-word", "max"); // stale while revalivate

    return new Response("Path revalidated", { status: 200 });
}
