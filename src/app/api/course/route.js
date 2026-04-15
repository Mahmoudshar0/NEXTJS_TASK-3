import dbConnection from "@/lib/dbConnected.js";
import Course from "@/models/course.model.js";

export async function GET() {
  await dbConnection();
  const courses = await Course.find();
  return Response.json(courses, { status: 200 });
}

export async function POST(request) {
  await dbConnection();
  const body = await request.json();
  const course = await Course.create(body);
  await course.save();
  return Response.json(course, { status: 201 });
}