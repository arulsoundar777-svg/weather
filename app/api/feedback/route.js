import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Feedback from "@/models/feedbackModel";

export async function POST(request) {
  try {
    await connectDB();
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const feedback = await Feedback.create({ name, email, message });

    return NextResponse.json(
      { message: "Feedback added", feedback },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to add feedback", details: err.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    // console.log(feedbacks, "get data ")
    return NextResponse.json({ feedbacks });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch data", details: err.message },
      { status: 500 }
    );
  }

}
