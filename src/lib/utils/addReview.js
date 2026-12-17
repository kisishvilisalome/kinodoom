import readData from "./readData";
import writeData from "./writeData";

const addReview = async (id, { name, stars, text }) => {
  if (!name || typeof name !== "string" || name.trim().length < 2)
    throw new Error("Name must be at least 2 characters!");

  const starsNumber = Number(stars);
  if (!Number.isInteger(starsNumber) || starsNumber < 1 || starsNumber > 5)
    throw new Error("Please choose 1 to 5 stars!");

  const data = await readData();
  const movie = data.find((item) => item.id === id);

  if (!movie) throw new Error(`Movie id:${id} couldn't been found!`);

  const reviews = movie.reviews || [];
  const nextReviewId = reviews.length
    ? Math.max(...reviews.map((review) => review.id)) + 1
    : 1;

  const newReview = {
    id: nextReviewId,
    name: name.trim(),
    stars: starsNumber,
    text: text ? text.trim().slice(0, 300) : "",
  };

  const modifiedArray = data.map((item) => {
    if (item.id === id) {
      return { ...item, reviews: [newReview, ...reviews] };
    }
    return item;
  });

  await writeData(modifiedArray);

  return { message: "Review added!" };
};

export default addReview;