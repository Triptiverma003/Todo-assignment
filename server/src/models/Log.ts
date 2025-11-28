import mongoose, { Document, Schema } from "mongoose";

export interface ILog extends Document {
  message: string;
  stack?: string;
  route?: string;
}

const logSchema = new Schema<ILog>(
  {
    message: String,
    stack: String,
    route: String
  },
  { timestamps: true }
);

export default mongoose.model<ILog>("Log", logSchema);
