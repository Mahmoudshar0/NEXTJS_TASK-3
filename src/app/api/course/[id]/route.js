import dbConnection from "@/lib/dbConnected.js";
import Course from "@/models/course.model.js";

export async function GET(request, {params}) {
  await dbConnection();
  const { id } = await params;
  console.log(id);
  const course = await Course.findById(id);
    if (!course) {
      return Response.json({ message: "Course not found" }, { status: 404 });
    }
  return Response.json(course, { status: 200 });
}
