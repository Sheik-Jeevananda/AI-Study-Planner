import mongoose, { Document, Schema } from 'mongoose';

export interface ISyllabus extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  rawText: string;
  fileName: string;
}

const SyllabusSchema = new Schema<ISyllabus>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  rawText: { type: String, required: true },
  fileName: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<ISyllabus>('Syllabus', SyllabusSchema);