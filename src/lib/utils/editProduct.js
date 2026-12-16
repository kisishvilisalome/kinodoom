import readData from "./readData";
import writeData from "./writeData";

const editProduct = async (id, { title, description, category, genres, year, imdbRating, rottenTomatoes, image }) => {
  const validTitle = typeof title === "string" && title.trim() ? true : false;
  const validDescription = typeof description === "string" && description.trim() ? true : false;
  const validCategory = typeof category === "string" && category.trim() ? true : false;
  const validGenres = Array.isArray(genres) && genres.length > 0;
  const validYear = Number.isInteger(year);
  const validImdb = typeof imdbRating === "number" && imdbRating >= 0 && imdbRating <= 10;
  const validRotten = typeof rottenTomatoes === "number" && rottenTomatoes >= 0 && rottenTomatoes <= 100;
  const validImage = typeof image === "string" && image.trim() ? true : false;

  const data = await readData();

  if (!data.some((movie) => movie.id === id))
    throw new Error(`Movie id:${id} couldn't been found!`);

  const modifiedArray = data.map((movie) => {
    if (movie.id === id) {
      const modifiedObject = { ...movie };
      if (validTitle) modifiedObject.title = title;
      if (validDescription) modifiedObject.description = description;
      if (validCategory) modifiedObject.category = category;
      if (validGenres) modifiedObject.genres = genres;
      if (validYear) modifiedObject.year = year;
      if (validImdb) modifiedObject.imdbRating = imdbRating;
      if (validRotten) modifiedObject.rottenTomatoes = rottenTomatoes;
      if (validImage) modifiedObject.image = image;

      return modifiedObject;
    }
    return movie;
  });

  await writeData(modifiedArray);

  return { message: `Movie id:${id} has been modified!` };
};

export default editProduct;