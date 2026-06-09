import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { url, shorturl } = await request.json();

    // Validate input
    if (!url || !shorturl) {
      return NextResponse.json(
        { error: "URL and short URL are required", message: "Please provide both fields" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("BitBreaks");
    const collection = db.collection("url");

    // Check if short URL already exists
    const existing = await collection.findOne({ shorturl: shorturl });
    if (existing) {
      return NextResponse.json(
        { error: "Short URL already exists", message: "This short URL is already taken. Please choose another." },
        { status: 409 }
      );
    }

    // Save to database
    await collection.insertOne({
      url: url,
      shorturl: shorturl,
      createdAt: new Date(),
      clicks: 0
    });

    return NextResponse.json({
      success: true,
      message: "URL shortened successfully!",
      shorturl: shorturl
    });

  } catch (error) {
    console.error("Error saving URL:", error);
    return NextResponse.json(
      { error: "Internal server error", message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}