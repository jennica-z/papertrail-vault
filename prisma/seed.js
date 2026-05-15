import { PrismaClient } from "../src/generated/prisma/index.js";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // 1. users
  const password = await bcrypt.hash("123456", 10);

  const admin = await db.user.create({
    data: {
      username: "admin",
      email: "admin@papertrail-vault.dev",
      password,
      fullName: "System Admin",
      role: "ADMIN",
    },
  });

  const user = await db.user.create({
    data: {
      username: "demo",
      email: "demo@papertrail-vault.dev",
      password,
      fullName: "Demo User",
      role: "USER",
    },
  });

  // 2. categories
  const tech = await db.category.create({
    data: {
      categoryName: "Tech",
      createdBy: admin.id,
    },
  });

  const ai = await db.category.create({
    data: {
      categoryName: "AI",
      createdBy: admin.id,
    },
  });

  const life = await db.category.create({
    data: {
      categoryName: "Life",
      createdBy: admin.id,
    },
  });

  // 3. posts
  const post1 = await db.post.create({
    data: {
      title: "Welcome to papertrail-vault",
      description: "A modern blog API with approval workflow.",
      createdBy: admin.id,
      status: "APPROVED",
      categories: {
        connect: [{ id: tech.id }],
      },
    },
  });

  const post2 = await db.post.create({
    data: {
      title: "AI is changing development",
      description: "How AI tools reshape software engineering.",
      createdBy: user.id,
      status: "APPROVED",
      categories: {
        connect: [{ id: ai.id }],
      },
    },
  });

  const post3 = await db.post.create({
    data: {
      title: "Simple life, better focus",
      description: "Minimalism and productivity thoughts.",
      createdBy: user.id,
      status: "PENDING",
      categories: {
        connect: [{ id: life.id }],
      },
    },
  });

  console.log("✅ Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });