import mongoose from "mongoose";
import { connectDb } from "../database";
import { Role } from "../modules/roles/role.model";
import { User } from "../modules/users/user.model";
import { hashPassword } from "../common/utils/hash";

async function seedAdmin() {
  await connectDb();

  const adminEmail = "admin@example.com";
  const adminPassword = "AdminPass123!";

  const adminRole = await Role.findOne({ name: "admin" });

  if (!adminRole) {
    throw new Error("Admin role not found. Run seed:roles first.");
  }

  const existingAdmin = await User.findOne({ email: adminEmail });

  if (existingAdmin) {
    console.log("ℹ️ Admin user already exists");
    await mongoose.disconnect();
    return;
  }

  const passwordHash = await hashPassword(adminPassword);

  const adminUser = await User.create({
    name: "System Admin",
    email: adminEmail,
    passwordHash,
    isEmailVerified: true,
    isActive: true,
    roleIds: [adminRole._id],
    permissionOverrides: [],
  });

  console.log("✅ Admin user created:");
  console.log({
    email: adminEmail,
    password: adminPassword,
    userId: adminUser._id.toString(),
  });

  await mongoose.disconnect();
}

seedAdmin().catch((error) => {
  console.error("❌ Failed to seed admin user:", error);
  process.exit(1);
});
