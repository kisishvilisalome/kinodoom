import readData from "./readData";
import writeData from "./writeData";

const createProduct = async ({ title, description, category, genres, year, imdbRating, rottenTomatoes, image }) => {
  if (!title || !description || !image || !category)
    throw new Error("title, description, image and category are mandatory!");

  try {
    const data = await readData();
    const nextSafeId = data.length ? Math.max(...data.map((movie) => movie.id)) + 1 : 1;

    const newObj = {
      id: nextSafeId,
      title,
      description,
      category,
      genres: genres && genres.length ? genres : [category],
      year: year ?? null,
      imdbRating: imdbRating ?? null,
      rottenTomatoes: rottenTomatoes ?? null,
      image,
      reviews: [],
    };

    const modifiedArray = [newObj, ...data];

    const result = await writeData(modifiedArray);

    if (result.success) return newObj;
  } catch (error) {
    return { message: "couldn't write the data!" };
  }
};
export default createProduct;
