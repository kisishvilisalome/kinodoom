"use client";
import React, { useState } from "react";
import styles from "./page.module.css";

const Crud = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [id, setId] = useState("");

  const createProduct = async () => {
    const response = await fetch(`${process.env.API_BASE_URL}/api/products`, {
      method: "POST",
      body: JSON.stringify({ title, description, category, price, image, id }),
      headers: {"Content-Type":"application/json"}
    });

    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const updateProduct = async () => {
    const response = await fetch(`${process.env.API_BASE_URL}/api/products`, {
      method: "PUT",
      body: JSON.stringify({ id, title, description, category, price, image }),
    });

    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const deleteProduct = async () => {
    const response = await fetch(`${process.env.API_BASE_URL}/api/products?id=${id}`, {
      method: "DELETE"
    });

    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const submitProduct = async () => {
    await createProduct();
    setTitle("");
    setDescription("");
    setCategory("");
    setImage("");
    setPrice("");
  };

  return (
    <main className={styles.mainCont}>
      <label htmlFor="title">Product Title:</label>
      <input
        value={title}
        type="text"
        name="product title"
        id="title"
        placeholder="title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        value={description}
        type="text"
        name="product description"
        placeholder="description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        value={category}
        type="text"
        name="product category"
        placeholder="category"
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        value={price}
        type="text"
        name="price"
        placeholder="price"
        onChange={(e) => setPrice(Number(e.target.value))}
      />
      <input
        value={image}
        type="text"
        name="image"
        placeholder="product image url"
        onChange={(e) => setImage(e.target.value)}
      />
      <input
        value={id}
        type="number"
        name="id"
        placeholder="id to edit product"
        onChange={(e) => setId(Number(e.target.value))}
      />
      <button className={styles.btn} onClick={submitProduct}>
        Submit new Product
      </button>
      <button className={styles.btn} onClick={updateProduct}>
        Update Specific Product
      </button>
      <button className={styles.btn} onClick={deleteProduct}>
        Delete Specific Product
      </button>
    </main>
  );
};

export default Crud;
