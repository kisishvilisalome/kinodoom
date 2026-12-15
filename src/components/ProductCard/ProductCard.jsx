"use client";
import React, { useState } from "react";
import styles from "./ProductCard.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

const ProductCard = ({ title, id, imageUrl, price }) => {
  const router = useRouter();
  const [loadError, setLoadError] = useState(false);

  return (
    <div
      className={styles.productCard}
      onClick={() => router.push(`/products/${id}`)}
    >
      <Image
        src={loadError ? "/image-placeholder.png" : imageUrl}
        alt="Product Image"
        width={250}
        height={300}
        loading="eager"
        className={styles.productImage}
        onError={() => setLoadError(true)}
      />
      <div className={styles.infoCont}>
        <h3>{title}</h3>
        <span>{price + "₾"}</span>
      </div>
    </div>
  );
};

export default ProductCard;
