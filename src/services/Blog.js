import api from "./api";

// get blogs
export const getBlogs = async () => {
  const response = await api.get(`/blogs`);
  return response.data;
};

//get categories

export const getCategories= async () => {
  const response = await api.get(`/categories`);
  return response.data;
};