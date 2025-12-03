import { CommentService } from "./comment.service";

const commentService = new CommentService();

export const CommentController = {
  async createComment(body: any, user: any, set: any) {
    return commentService.createComment(user, body);
  },

  async getCommentsByPost(postId: string) {
    return commentService.getCommentsByPost(postId);
  },
};
