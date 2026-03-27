import apiClient from "./apiClient";
import type { Post, Comment } from "../types";

export const getPosts = async (): Promise<Post[]> => {
  try {
    const response = await apiClient.get<Post[]>("/posts");
    return response.data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
};

export const getPostByUser = async (userId: number): Promise<Post[]> => {
  try {
    const response = await apiClient.get<Post[]>(`/posts`, { params: { userId } });
    return response.data;
  } catch (error) {
    console.error(`Error fetching posts for user ${userId}:`, error);
    throw error;
  }
};

export const getPostComments = async (postId: number): Promise<Comment[]> => {
  try {
    const response = await apiClient.get<Comment[]>(`/posts/${postId}/comments`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching comments for post ${postId}:`, error);
    throw error;
  }
};