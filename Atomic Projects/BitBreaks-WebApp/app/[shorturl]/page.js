import clientPromise from "@/lib/mongodb";
import { redirect } from "next/navigation";

export default async function Page({ params }) {
    const { shorturl } = await params;

    const client = await clientPromise;
    const db = client.db("BitBreaks");
    const collection = db.collection("url");

    const doc = await collection.findOne({ shorturl: shorturl });
    
    if (doc) {
        // Increment click count (optional)
        await collection.updateOne(
            { shorturl: shorturl },
            { $inc: { clicks: 1 } }
        );
        redirect(doc.url);
    } else {
        redirect(`${process.env.NEXT_PUBLIC_HOST || 'http://localhost:3000'}`);
    }
}