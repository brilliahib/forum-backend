import { Elysia, t } from "elysia";
import { CommentController } from "./comment.controller";
import { getUserFromJWT } from "../../utils/user/get-user.utils";
import jwt from "@elysiajs/jwt";

export const CommentModule = new Elysia({ prefix: "/comments" })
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

      return CommentController.createComment(body, user, set);
    },
    {
      body: t.Object({
        postId: t.String(),
        content: t.String(),
      }),
    }
  )
  .get("/post/:postId", async ({ params }) =>
    CommentController.getCommentsByPost(params.postId)
  );
