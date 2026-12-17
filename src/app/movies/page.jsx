import React from "react";
import Link from "next/link";
import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";

export const instant = false;

const categories = ["Action", "Sci-Fi", "Animation", "Comedy", "Documentary"];

const getCommunityRating = (movie) => {
  const reviews = movie.reviews || [];
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length;
};

// building the lnk so that chosen category and sort stay togther
const buildLink = (newSort, newCategory) => {
  const params = [];
  if (newSort) params.push(`sort=${newSort}`);
  if (newCategory) params.push(`category=${newCategory}`);
  return params.length ? `/movies?${params.join("&")}` : "/movies";
};

const ProductPage = async ({ params, searchParams }) => {
  const { category, sort } = await searchParams;

  // სერვერის მხარეს fetching:
  const products = await fetch(
    `${process.env.API_BASE_URL}/api/products?category=${category}`,
  );
  const parsedData = await products.json();

  if (!products.ok) throw new Error(parsedData.message);

  //sorting by choseEn rating
  const movies = [...parsedData];
  if (sort === "imdb") {
    movies.sort((a, b) => (b.imdbRating || 0) - (a.imdbRating || 0));
  } else if (sort === "rotten") {
    movies.sort((a, b) => (b.rottenTomatoes || 0) - (a.rottenTomatoes || 0));
  } else if (sort === "community") {
    movies.sort((a, b) => getCommunityRating(b) - getCommunityRating(a));
  }

  return (
    <main className={styles.mainCont}>
      <h1>Movies & TV Shows</h1>

      <div className={styles.filters}>
        <span>Sort by:</span>
        <Link href={buildLink(null, category)} className={!sort ? styles.active : ""}>
          Default
        </Link>
        <Link href={buildLink("imdb", category)} className={sort === "imdb" ? styles.active : ""}>
          IMDb
        </Link>
        <Link href={buildLink("rotten", category)} className={sort === "rotten" ? styles.active : ""}>
          Rotten Tomatoes
        </Link>
        <Link href={buildLink("community", category)} className={sort === "community" ? styles.active : ""}>
          Community
        </Link>
      </div>

      <div className={styles.filters}>
        <span>Genre:</span>
        <Link href={buildLink(sort, null)} className={!category ? styles.active : ""}>
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat}
            href={buildLink(sort, cat)}
            className={category === cat ? styles.active : ""}
          >
            {cat}
          </Link>
        ))}
      </div>

      <div className={styles.productListCont}>
        {movies.map((product) => {
          return (
            <ProductCard
              key={product.id}
              title={product.title}
              id={product.id}
              imageUrl={product.image}
              imdbRating={product.imdbRating}
            />
          );
        })}
      </div>
    </main>
  );
};

export default ProductPage;
