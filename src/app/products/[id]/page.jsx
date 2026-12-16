import { React } from "react";
import styles from "./page.module.css";
export const instant = false;
import Image from "next/image";

const ProductPage = async ({ params }) => {
  const { id } = await params;

  const response = await fetch(`${process.env.API_BASE_URL}/api/products/${id}`);
  const { title, description, price, image } = await response.json();
  const imgUrl = image.startsWith("http") ? image : `${process.env.API_BASE_URL}${image}`;
  const isImgOk = await fetch(imgUrl);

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
          <h2>{title}</h2>
          <p>{description}</p>
          <span>{price + "₾"}</span>
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
