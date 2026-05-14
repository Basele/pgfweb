
import mongoose from "mongoose";


const ProgramSchema = new mongoose.Schema(
  {
    title: String,
    description: String
  },
  { timestamps: true }
);


export default mongoose.models.Program || mongoose.model("Program", ProgramSchema);
