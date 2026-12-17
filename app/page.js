import { cacheTag } from "next/cache";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import Loading from "./components/Loading";
/*
The components are static until we use fetch, cookies function, Mah.random in it. If we use these functions and still want to mark the component as static , we need to use "use cache" directive inside the component.
Otherwise, the component will be treated as dynamic.
*/
export default async function Home() {
    return (
        <div className="grid min-h-screen p-8">
            <main className="flex flex-col gap-8 items-center">
                <h1 className="text-4xl sm:text-6xl font-bold text-center sm:text-left my-20">
                    Next.js 16{" "}
                    <span className="text-blue-600">Cache Components</span>
                </h1>

                <StaticWord />

                <Suspense fallback={<Loading />}>
                    <DynamicWord />
                </Suspense>

                <Suspense fallback={<Loading />}>
                    <RandomNumber />
                </Suspense>

                <Suspense fallback={<Loading />}>
                    <ThemeInfo />
                </Suspense>
            </main>
        </div>
    );
}

async function DynamicWord() {
    console.log("DynamicWord ran");

    const res = await fetch("https://random-word-api.vercel.app/api");
    const data = await res.json();

    return (
        <div className="text-2xl bg-purple-700 p-4 rounded text-center w-2xl font-bold">
            Dynamic Content: {data}
        </div>
    );
}

async function StaticWord() {
    "use cache";
    // cacheLife("minutes");
    cacheTag("get-random-word");
    console.log("StaticWord ran");

    const res = await fetch("https://random-word-api.vercel.app/api");
    const data = await res.json();

    return (
        <div className="text-2xl bg-green-700 p-4 rounded text-center w-2xl font-bold">
            Static Content: {data}
        </div>
    );
}

async function RandomNumber() {
    // "use cache";
    console.log("Generating random number");
    await connection(); // ensure dynamic rendering
    const randomNumber = Math.floor(Math.random() * 100);
    return (
        <div className="text-2xl bg-red-700 p-4 rounded text-center w-2xl font-bold">
            Non-deterministic operation: {randomNumber}
        </div>
    );
}

async function ThemeInfo() {
    console.log("Fetching theme from cookies");
    const cookieStore = await cookies();
    const theme = cookieStore.get("theme")?.value ?? "light";

    return (
        <div className="text-2xl bg-rose-600 p-4 rounded text-center w-2xl font-bold">
            Runtime data: Theme {theme}
        </div>
    );
}
