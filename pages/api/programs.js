
import { connectDB } from "../../lib/mongodb";
import Program from "../../models/Program";
export default async function handler(req, res) {
  await connectDB();
  if (req.method === "GET") {
    const programs = await Program.find().sort({ createdAt: -1 });
    return res.json(programs);
  }
  if (req.method === "POST") {
    const newProgram = await Program.create(req.body);
    return res.json(newProgram);
  }
}
