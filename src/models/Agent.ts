import mongoose, { Schema, Document } from "mongoose";

export interface IAgent extends Document {
  name: string;
  description: string;
  systemPrompt: string;
  modelPreference: string;
  isPublic: boolean;
  creatorId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AgentSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    systemPrompt: { type: String, required: true },
    modelPreference: { type: String, default: "gpt-4o" },
    isPublic: { type: Boolean, default: false },
    creatorId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Agent || mongoose.model<IAgent>("Agent", AgentSchema);
