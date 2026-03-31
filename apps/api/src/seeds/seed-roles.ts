import mongoose from "mongoose";
import { connectDb } from "../database";
import { Role } from "../modules/roles/role.model";
import { PERMISSIONS } from "../common/utils/permissions";

async function seedRoles() {
  await connectDb();

  console.log("🌱 Seeding roles...");

  await Role.deleteMany({});

  const userRole = await Role.create({
    name: "user",
    description: "Default user role",
    permissions: [
      PERMISSIONS.USER_READ,
      PERMISSIONS.USER_UPDATE,
      PERMISSIONS.SESSION_READ,
      PERMISSIONS.SESSION_REVOKE,
    ],
  });

  const adminRole = await Role.create({
    name: "admin",
    description: "Administrator role",
    permissions: [
      PERMISSIONS.ADMIN_ACCESS,
      PERMISSIONS.USER_READ,
      PERMISSIONS.USER_CREATE,
      PERMISSIONS.USER_UPDATE,
      PERMISSIONS.USER_DELETE,
      PERMISSIONS.ROLE_READ,
      PERMISSIONS.ROLE_CREATE,
      PERMISSIONS.ROLE_UPDATE,
      PERMISSIONS.ROLE_DELETE,
      PERMISSIONS.SESSION_READ,
      PERMISSIONS.SESSION_REVOKE,
    ],
  });

  console.log("✅ Roles created:");
  console.log({ userRole, adminRole });

  await mongoose.disconnect();
}

seedRoles().catch((error) => {
  console.error("❌ Failed to seed roles:", error);
  process.exit(1);
});
