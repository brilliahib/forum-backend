import { Elysia } from "elysia";
import bcrypt from "bcrypt";
import prisma from "../../utils/prisma/prisma.utils";
import jwt from "@elysiajs/jwt";
import { fail, ok } from "../../utils/responses/response.util";

export const authModule = new Elysia({ prefix: "/auth" })
  .use(
    jwt({
      name: "jwt",
      secret: process.env.JWT_SECRET!,
    })
  )
  .post("/register", async ({ body, set }) => {
    const { name, email, password } = body as any;

    const exist = await prisma.user.findUnique({ where: { email } });
    if (exist) {
      set.status = 400;
      return fail("Email has been registered");
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { name, email, password: hashed },
    });

    return ok("Registration successful", user);
  })

  .post("/login", async ({ body, jwt, set }) => {
    const { email, password } = body as any;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      set.status = 400;
      return fail("Email not found");
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      set.status = 400;
      return fail("Incorrect password");
    }

    const token = await jwt.sign({
      id: user.id,
      name: user.name,
      role: "user",
    });

    return ok("Login successful", { token });
  });
