import { Elysia, t } from "elysia";
import { PostController } from "./post.controller";
import { getUserFromJWT } from "../../utils/user/get-user.utils";
import jwt from "@elysiajs/jwt";

export const PostModule = new Elysia({ prefix: "/posts" })
  .use(
    jwt({
      name: "jwt",
      secret: process.env.JWT_SECRET!,
    })
  )
  .post(
    "/",
    async ({ jwt, headers, set, body }) => {
      const user = await getUserFromJWT(jwt, headers, set);
      if (!user) return { error: "Unauthorized" };

      return PostController.createPost(body, user, set);
    },
    {
      body: t.Object({
        title: t.String(),
        content: t.Optional(t.String()),
      }),
    }
  )
  .get("/", () => PostController.getPosts())
  .get("/:id", async ({ params }) => PostController.getPostById(params.id));
