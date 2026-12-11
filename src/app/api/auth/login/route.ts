import { NextRequest } from "next/server";
import { prisma, withDbRetry } from "@/lib/prisma";
import { loginSchema } from "@/lib/validators/auth";
import {
  SESSION_COOKIE_NAME,
  signAdminToken,
  verifyPassword,
} from "@/lib/auth";
import { SESSION_DURATION_SECONDS } from "@/lib/jwt";
import { apiSuccess, AppError, handleRouteError } from "@/lib/api-response";
import type { AdminRole } from "@/types";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = loginSchema.parse(body);

    // Retry 1 lần sau 500ms nếu Neon Serverless Postgres vừa cold-start / timeout kết nối
    const admin = await withDbRetry(
      () =>
        prisma.adminUser.findUnique({
          where: { email },
        }),
      { retries: 1, delayMs: 500 }
    );

    if (!admin) {
      throw new AppError(401, "UNAUTHORIZED", "Email hoặc mật khẩu không đúng.");
    }

    const isValid = await verifyPassword(password, admin.passwordHash);
    if (!isValid) {
      throw new AppError(401, "UNAUTHORIZED", "Email hoặc mật khẩu không đúng.");
    }

    const token = await signAdminToken({
      sub: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role as AdminRole,
    });

    const response = apiSuccess({
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role as AdminRole,
      },
    });

    response.headers.set("Cache-Control", "no-store, max-age=0");
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: SESSION_DURATION_SECONDS,
    });

    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
