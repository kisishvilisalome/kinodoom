import styles from "./page.module.css";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider/HeroSlider";
import ProductCard from "@/components/ProductCard/ProductCard";

// რომელი ფილმები გამოჩნდება slider-ში
const trendingIds = [1, 13, 3, 12, 14];

export default async function Home() {
  let movies = [];

  try {
    const response = await fetch(`${process.env.API_BASE_URL}/api/products`);
    if (response.ok) movies = await response.json();
  } catch (error) {
    movies = [];
  }

  const slides = trendingIds
    .map((id) => movies.find((movie) => movie.id === id))
    .filter(Boolean);

  const topRated = [...movies]
    .filter((movie) => movie.imdbRating)
    .sort((a, b) => b.imdbRating - a.imdbRating)
    .slice(0, 4);

  return (
    <main className={styles.main}>
      {movies.length === 0 ? (
        <p className={styles.errorText}>Movies could not be loaded right now.</p>
      ) : (
        <>
          <HeroSlider slides={slides} />

          <section>
            <div className={styles.sectionHeader}>
              <h2>Top Rated</h2>
              <Link href="/movies">See all →</Link>
            </div>
            <div className={styles.grid}>
              {topRated.map((movie) => (
                <ProductCard
                  key={movie.id}
                  title={movie.title}
                  id={movie.id}
                  imageUrl={movie.image}
                  imdbRating={movie.imdbRating}
                />
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}