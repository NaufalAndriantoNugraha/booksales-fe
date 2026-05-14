import { API } from "../_api";
import { PUBLIC_API } from "../_api";

export const getPublicBooks = async () => {
  const { data } = await PUBLIC_API.get("/books");
  return data;
};

export const showPublicBook = async (id) => {
  const { data } = await PUBLIC_API.get(`/books/${id}`);
  return data.data;
};

export const getBooks = async () => {
  const { data } = await API.get("/books");
  return data;
};

export const createBook = async (data) => {
  try {
    const response = await API.post("/books", data);
    return response.data;
  } catch (error) {
    console.log(`Error: ${error}`);
    throw error;
  }
};

export const showBook = async (id) => {
  try {
    const { data } = await API.get(`/books/${id}`);
    return data.data;
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const updateBook = async (id, data) => {
  try {
    const response = await API.post(`books/${id}`, data);
    return response.data;
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const deleteBook = async (id) => {
  try {
    await API.delete(`/books/${id}`);
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const getPublicGenres = async () => {
  const { data } = await PUBLIC_API.get("/genres");
  return data;
};

export const getPublicAuthors = async () => {
  const { data } = await PUBLIC_API.get("/authors");
  return data;
};

export const getGenres = async () => {
  const { data } = await API.get("/genres");
  return data;
};

export const getAuthors = async () => {
  const { data } = await API.get("/authors");
  return data;
};

export const createAuthor = async (data) => {
  try {
    const response = await API.post("/authors", data);
    return response.data;
  } catch (error) {
    console.log(`Error: ${error}`);
    throw error;
  }
};

export const createGenre = async (data) => {
  try {
    const response = await API.post("/genres", data);
    return response.data;
  } catch (error) {
    console.log(`Error: ${error}`);
    throw error;
  }
};

export const showAuthor = async (id) => {
  try {
    const { data } = await API.get(`/authors/${id}`);
    return data.data;
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const updateAuthor = async (id, data) => {
  try {
    const response = await API.post(`/authors/${id}`, data);
    return response.data;
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const deleteAuthor = async (id) => {
  try {
    await API.delete(`/authors/${id}`);
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const showGenre = async (id) => {
  try {
    const { data } = await API.get(`/genres/${id}`);
    return data.data;
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const updateGenre = async (id, data) => {
  try {
    const response = await API.post(`/genres/${id}`, data);
    return response.data;
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const deleteGenre = async (id) => {
  try {
    await API.delete(`/genres/${id}`);
  } catch (e) {
    console.log(e);
    throw e;
  }
};
