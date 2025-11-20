import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Feedback from "@/models/feedbackModel";

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const { name, email, message } = await request.json();

    const updated = await Feedback.findByIdAndUpdate(
      id,
      { name, email, message },
      { new: true }
    );

    if (!updated)
      return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({
      message: "Updated successfully",
      updated,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Update failed", details: err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    const deleted = await Feedback.findByIdAndDelete(id);

    if (!deleted)
      return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (err) {
    return NextResponse.json(
      { error: "Delete failed", details: err.message },
      { status: 500 }
    );
  }
}
