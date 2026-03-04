import mongoose, { Schema, Document } from "mongoose";

export interface IFeature extends Document {
  product: mongoose.Types.ObjectId;
}

const FeatureSchema = new Schema<IFeature>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", unique: true }
  },
  { timestamps: true }
);

export default mongoose.model<IFeature>("Feature", FeatureSchema);