"use client";
import React, { useState } from "react";
import styles from "./ProductCard.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

const ProductCard = ({ title, id, imageUrl, imdbRating }) => {
  const router = useRouter();
  const [loadError, setLoadError] = useState(false);

  return (
    <div
      className={styles.productCard}
      onClick={() => router.push(`/movies/${id}`)}
    >
      <div className={styles.imageWrap}>
        <Image
          src={loadError ? "/image-placeholder.png" : imageUrl}
          alt={title}
          width={250}
          height={375}
          loading="eager"
          className={styles.productImage}
          onError={() => setLoadError(true)}
        />
        <span className={styles.ratingBadge}>
          {imdbRating ? (
            <>
              <span className={styles.star}>★</span> {imdbRating}
            </>
          ) : (
            "Soon"
          )}
        </span>
      </div>
      <div className={styles.infoCont}>
        <h3>{title}</h3>
      </div>
    </div>
  );
};

export default ProductCard;
