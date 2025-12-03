import { Elysia } from "elysia";
import { PostModule } from "./modules/post/post.module";
import { CommentModule } from "./modules/comment/comment.module";

const app = new Elysia()
  .get("/", () => "Welcome to the Forum API")
  .use(PostModule)
  .use(CommentModule)
  .listen(3000);

// console.log(
//   `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
// );

export default app;
