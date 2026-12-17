import { React } from "react";
import styles from "./page.module.css";
export const instant = false;
import Image from "next/image";
import ReviewForm from "@/components/ReviewForm/ReviewForm";

const MoviePage = async ({ params }) => {
  const { id } = await params;

  const response = await fetch(`${process.env.API_BASE_URL}/api/products/${id}`);
  const { title, description, image, year, genres, type, episodes, imdbRating, rottenTomatoes, reviews } = await response.json();
  const imgUrl = image.startsWith("http") ? image : `${process.env.API_BASE_URL}${image}`;
  const isImgOk = await fetch(imgUrl);

  const reviewList = reviews || [];
  const communityRating = reviewList.length
    ? (reviewList.reduce((sum, review) => sum + review.stars, 0) / reviewList.length).toFixed(1)
    : null;

  return (
    <main className={styles.mainCont}>
      <div className={styles.productCont}>
        <div className={styles.imgCont}>
          <Image
            src={isImgOk.ok ? image : "/image-placeholder.png"}
            alt={title}
            width={400}
            height={300}
            className={styles.productImage}
            loading={"eager"}
          />
        </div>
        <div className={styles.productInfoCont}>
          <h2>
            {title} ({year})
          </h2>
          {type && <span className={styles.genreTag}>{type}</span>}
          {episodes && <p>{episodes} episodes</p>}
          <div className={styles.genres}>
            {genres?.map((genre) => (
              <span key={genre} className={styles.genreTag}>
                {genre}
              </span>
            ))}
          </div>
          <p>{description}</p>
          <div className={styles.ratings}>
            <span>IMDb: {imdbRating ? imdbRating : "Not yet rated"}</span>
            <span>
              Rotten Tomatoes: {rottenTomatoes ? `${rottenTomatoes}%` : "Not yet rated"}
            </span>
            <span>
              Community: {communityRating ? `${communityRating} / 5` : "No reviews yet"}
            </span>
          </div>
          <div className={styles.reviewsCont}>
            <h3>Reviews</h3>
            {reviewList.length === 0 && <p>No reviews yet.</p>}
            {reviewList.map((review) => (
              <div key={review.id} className={styles.review}>
                <strong>{review.name}</strong>{" "}
                <span className={styles.stars}>
                {"★".repeat(review.stars)}
                {"☆".repeat(5 - review.stars)}
              </span>
                {review.text && <p>{review.text}</p>}
              </div>
            ))}
            <ReviewForm movieId={id} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default MoviePage;
