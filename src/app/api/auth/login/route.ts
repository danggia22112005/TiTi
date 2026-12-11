import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validators/auth";
import {
  getSessionCookieOptions,
  signAdminToken,
  verifyPassword,
} from "@/lib/auth";
import { apiSuccess, AppError, handleRouteError } from "@/lib/api-response";
import type { AdminRole } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = loginSchema.parse(body);

    const admin = await prisma.adminUser.findUnique({
      where: { email },
    });

    if (!admin) {
      throw new AppError(401, "UNAUTHORIZED", "Invalid email or password");
    }

    const isValid = await verifyPassword(password, admin.passwordHash);
    if (!isValid) {
      throw new AppError(401, "UNAUTHORIZED", "Invalid email or password");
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

    const cookieOpts = getSessionCookieOptions();
    response.cookies.set(cookieOpts.name, token, {
      httpOnly: cookieOpts.httpOnly,
      sameSite: cookieOpts.sameSite,
      secure: cookieOpts.secure,
      path: cookieOpts.path,
      maxAge: cookieOpts.maxAge,
    });

    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
