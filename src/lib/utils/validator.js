const validator = ({ title, description, category, genres, year, imdbRating, rottenTomatoes, image }) => {
    if (!title || typeof title !== "string" || title.trim().length < 2)
      throw new Error("Title is not valid!");
  
    if (!description || typeof description !== "string" || description.trim().length < 10)
      throw new Error("Description is not valid!");
  
    if (!category || typeof category !== "string" || category.trim().length < 4)
      throw new Error("Category is not valid!");
  
    if (!image || typeof image !== "string")
      throw new Error("Image is not valid!");
  
    if (genres !== undefined && !Array.isArray(genres))
      throw new Error("Genres are not valid!");
  
    if (year !== null && year !== undefined && (!Number.isInteger(year) || year < 1888 || year > 2100))
      throw new Error("Year is not valid!");
  
    if (imdbRating !== null && imdbRating !== undefined && (typeof imdbRating !== "number" || imdbRating < 0 || imdbRating > 10))
      throw new Error("IMDb rating must be between 0 and 10!");
  
    if (rottenTomatoes !== null && rottenTomatoes !== undefined && (typeof rottenTomatoes !== "number" || rottenTomatoes < 0 || rottenTomatoes > 100))
      throw new Error("Rotten Tomatoes must be between 0 and 100!");
  };
  export default validator;