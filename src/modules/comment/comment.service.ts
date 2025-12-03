import prisma from "../../utils/prisma/prisma.utils";

export class CommentService {
  async createComment(user: any, data: { postId: string; content: string }) {
    return prisma.comment.create({
      data: {
        postId: data.postId,
        content: data.content,
        authorId: user.id,
      },
    });
  }

  async getCommentsByPost(postId: string) {
    return prisma.comment.findMany({
      where: { postId },
      include: { author: true },
      orderBy: { createdAt: "asc" },
    });
  }
}
