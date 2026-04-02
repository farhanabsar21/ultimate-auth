import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  isEmailVerified: boolean;
  isActive: boolean;

  roleIds: Types.ObjectId[];
  permissionOverrides: string[];

  lastLoginAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    passwordHash: {
      type: String,
      required: true,
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    roleIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Role",
      },
    ],

    permissionOverrides: [
      {
        type: String,
      },
    ],

    lastLoginAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

// Optional: hide passwordHash when converting to JSON
userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    const obj = ret as typeof ret & { passwordHash?: string };
    const { passwordHash, ...sanitized } = obj;
    return sanitized;
  },
});

export const User = mongoose.model<IUser>("User", userSchema);
