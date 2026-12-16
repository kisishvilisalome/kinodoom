"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HeroSlider.module.css";

const HeroSlider = ({ slides }) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // ავტომატური გადართვა ყოველ 5 წამში
  useEffect(() => {
    if (paused || !slides || slides.length === 0) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [paused, slides]);

  if (!slides || slides.length === 0) return null;

  const slide = slides[current];

  return (
    <section
      className={styles.hero}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={styles.backdrop}
        style={{ backgroundImage: `url(${slide.image})` }}
      />

      <div key={slide.id} className={styles.slide}>
        <div className={styles.info}>
          <span className={styles.label}>Now Trending</span>
          <h2 className={styles.slideTitle}>{slide.title}</h2>
          <div className={styles.tags}>
            {slide.genres?.map((genre) => (
              <span key={genre} className={styles.tag}>
                {genre}
              </span>
            ))}
          </div>
          <p className={styles.description}>{slide.description}</p>
          <span className={styles.rating}>
            {slide.imdbRating ? `⭐ ${slide.imdbRating} IMDb` : "Coming soon"}
          </span>
          <Link href={`/movies/${slide.id}`} className={styles.button}>
            View details
          </Link>
        </div>

        <div className={styles.posterWrap}>
          <Image
            src={slide.image}
            alt={slide.title}
            width={280}
            height={420}
            priority
            className={styles.poster}
          />
        </div>
      </div>

      <div className={styles.thumbs}>
        {slides.map((item, index) => (
          <div
            key={item.id}
            className={`${styles.thumb} ${index === current ? styles.activeThumb : ""}`}
            onMouseEnter={() => setCurrent(index)}
            onClick={() => setCurrent(index)}
          >
            <Image
              src={item.image}
              alt={item.title}
              width={64}
              height={90}
              className={styles.thumbImage}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;