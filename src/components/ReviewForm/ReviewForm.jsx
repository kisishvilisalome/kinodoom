"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ReviewForm.module.css";

const ReviewForm = ({ movieId }) => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [stars, setStars] = useState(0);
  const [hoverStars, setHoverStars] = useState(0);
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  const submitReview = async () => {
    const response = await fetch(`/api/products/${movieId}`, {
      method: "POST",
      body: JSON.stringify({ name, stars, text }),
      headers: { "Content-Type": "application/json" },
    });

    const result = await response.json();
    const readOnly = result.message && result.message.includes("read-only");

    setMessage(
      readOnly
        ? "Saving is turned off on the hosted site. It works when the project runs locally."
        : result.message,
    );

    if (response.ok) {
      setName("");
      setStars(0);
      setText("");
      router.refresh();
    }
  };

  return (
    <div className={styles.formCont}>
      <h3>Leave a review</h3>
      <div className={styles.starRow}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={star <= (hoverStars || stars) ? styles.starOn : styles.starOff}
            onMouseEnter={() => setHoverStars(star)}
            onMouseLeave={() => setHoverStars(0)}
            onClick={() => setStars(star)}
          >
            ★
          </span>
        ))}
      </div>
      <input
        value={name}
        type="text"
        placeholder="your name"
        onChange={(e) => setName(e.target.value)}
      />
      <textarea
        value={text}
        placeholder="write a short review (optional)"
        maxLength={300}
        onChange={(e) => setText(e.target.value)}
      />
      <button className={styles.btn} onClick={submitReview}>
        Submit review
      </button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default ReviewForm;