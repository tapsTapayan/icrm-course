import type { NextConfig } from "next";
import { createHash } from "crypto";

/** Soft teacher gate for static Firebase Hosting (password never shipped; only a hash). */
const teacherPassword =
  process.env.TEACHER_PASSWORD || process.env.NEXT_PUBLIC_TEACHER_PASSWORD || "icrm-teacher-dev";
const teacherPasswordHash = createHash("sha256").update(teacherPassword).digest("hex");

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_TEACHER_PASSWORD_HASH: teacherPasswordHash,
  },
};

export default nextConfig;
