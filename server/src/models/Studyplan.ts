import mongoose, { Document, Schema } from 'mongoose';

export interface IDay {
  day: number;
  topic: string;
  tasks: string[];
  duration: string;
}

export interface IStudyPlan extends Document {
  userId: mongoose.Types.ObjectId;
  syllabusId: mongoose.Types.ObjectId;
  title: string;
  totalDays: number;
  plan: IDay[];
}

const DaySchema = new Schema<IDay>({
  day: { type: Number, required: true },
  topic: { type: String, required: true },
  tasks: [{ type: String }],
  duration: { type: String, required: true },
});

const StudyPlanSchema = new Schema<IStudyPlan>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  syllabusId: { type: Schema.Types.ObjectId, ref: 'Syllabus', required: true },
  title: { type: String, required: true },
  totalDays: { type: Number, required: true },
  plan: [DaySchema],
}, { timestamps: true });

export default mongoose.model<IStudyPlan>('StudyPlan', StudyPlanSchema);