"use client";
import React, { useState } from "react";
import styles from "./page.module.css";

const Crud = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [genres, setGenres] = useState("");
  const [year, setYear] = useState("");
  const [imdbRating, setImdbRating] = useState("");
  const [rottenTomatoes, setRottenTomatoes] = useState("");
  const [image, setImage] = useState("");
  const [id, setId] = useState("");
  const [message, setMessage] = useState("");

  
  const buildMovie = () => ({
    title,
    description,
    category,
    genres: genres
      .split(",")
      .map((genre) => genre.trim())
      .filter((genre) => genre !== ""),
    year: year === "" ? null : Number(year),
    imdbRating: imdbRating === "" ? null : Number(imdbRating),
    rottenTomatoes: rottenTomatoes === "" ? null : Number(rottenTomatoes),
    image,
  });

  const showResult = async (response) => {
    const finalResponseFromApi = await response.json();
    const text =
      finalResponseFromApi.message ||
      (response.ok ? "Done!" : "Something went wrong");
    const readOnly = text.includes("read-only") || text.includes("write the data");

    setMessage(
      readOnly
        ? "Saving is turned off on the hosted site. It works when the project runs locally."
        : text,
    );
  };

  const createMovie = async () => {
    const response = await fetch("/api/products", {
      method: "POST",
      body: JSON.stringify({
        ...buildMovie(),
        image: image || "/image-placeholder.png",
        reviews: [],
      }),
      headers: { "Content-Type": "application/json" },
    });

    await showResult(response);
  };

  const updateMovie = async () => {
    const response = await fetch("/api/products", {
      method: "PUT",
      body: JSON.stringify({ id: Number(id), ...buildMovie() }),
      headers: { "Content-Type": "application/json" },
    });

    await showResult(response);
  };

  const deleteMovie = async () => {
    const response = await fetch(`/api/products?id=${id}`, {
      method: "DELETE",
    });

    await showResult(response);
  };

  const submitMovie = async () => {
    await createMovie();
    setTitle("");
    setDescription("");
    setCategory("");
    setGenres("");
    setYear("");
    setImdbRating("");
    setRottenTomatoes("");
    setImage("");
  };

  return (
    <main className={styles.mainCont}>
      <label htmlFor="title">Movie Title:</label>
      <input
        value={title}
        type="text"
        name="movie title"
        id="title"
        placeholder="title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        value={description}
        type="text"
        name="movie description"
        placeholder="description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        value={category}
        type="text"
        name="movie category"
        placeholder="main category (for example Action)"
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        value={genres}
        type="text"
        name="genres"
        placeholder="genres separated by commas (Action, Sci-Fi)"
        onChange={(e) => setGenres(e.target.value)}
      />
      <input
        value={year}
        type="number"
        name="year"
        placeholder="year"
        onChange={(e) => setYear(e.target.value)}
      />
      <input
        value={imdbRating}
        type="number"
        step="0.1"
        name="imdb rating"
        placeholder="IMDb rating"
        onChange={(e) => setImdbRating(e.target.value)}
      />
      <input
        value={rottenTomatoes}
        type="number"
        name="rotten tomatoes"
        placeholder="Rotten Tomatoes %"
        onChange={(e) => setRottenTomatoes(e.target.value)}
      />
      <input
        value={image}
        type="text"
        name="image"
        placeholder="poster path (for example /posters/doomsday.jpg)"
        onChange={(e) => setImage(e.target.value)}
      />
      <input
        value={id}
        type="number"
        name="id"
        placeholder="id to edit or delete movie"
        onChange={(e) => setId(e.target.value)}
      />
      <button className={styles.btn} onClick={submitMovie}>
        Submit new Movie
      </button>
      <button className={styles.btn} onClick={updateMovie}>
        Update Specific Movie
      </button>
      <button className={styles.btn} onClick={deleteMovie}>
        Delete Specific Movie
      </button>
      {message && <p>{message}</p>}
    </main>
  );
};

export default Crud;
