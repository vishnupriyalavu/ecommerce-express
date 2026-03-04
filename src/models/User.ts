import mongoose, { Schema, Document } from "mongoose";

interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "seller" | "buyer";
  addresses: Address[];
}

const AddressSchema = new Schema<Address>({
  street: String,
  city: String,
  state: String,
  country: String,
  pincode: String,
});

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["seller", "buyer"], default: "buyer" },
    addresses: [AddressSchema],
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);