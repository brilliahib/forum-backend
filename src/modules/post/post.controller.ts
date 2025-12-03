import { PostService } from "./post.service";

const postService = new PostService();

export const PostController = {
  async createPost(body: any, user: any, set: any) {
    return postService.createPost(user, body);
  },

  async getPosts() {
    return postService.getPosts();
  },

  async getPostById(id: string) {
    return postService.getPostById(id);
  },

  async deletePost(id: string, user: any, set: any) {
    return postService.deletePost(id, user.id);
  },
};
