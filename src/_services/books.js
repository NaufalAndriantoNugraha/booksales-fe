import API from "../_api";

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
