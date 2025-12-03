import prisma from "../../utils/prisma/prisma.utils";

export class PostService {
  async createPost(user: any, data: { title: string; content?: string }) {
    return prisma.post.create({
      data: {
        title: data.title,
        content: data.content || "",
        authorId: user.id,
      },
    });
  }

  async getPosts() {
    return prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async getPostById(id: string) {
    return prisma.post.findUnique({
      where: { id },
      include: { author: true },
    });
  }
}
