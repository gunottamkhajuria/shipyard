"use client";

import { useState } from "react";

type Review = { name: string; rating: number; text: string };

const REVIEWS: Review[] = [
  { name: "Aarav", rating: 5, text: "Exactly what I needed. Great quality for the price." },
  { name: "Meera", rating: 4, text: "Really solid. Shipping was fast and it feels premium." },
  { name: "Kabir", rating: 5, text: "Use it every day. Would happily buy again." },
  { name: "Isha", rating: 3, text: "Good overall, though I expected a little more." },
  { name: "Rohan", rating: 4, text: "Does the job well and looks great." },
];

export default function Reviews({ productId }: { productId: string }) {
  const [minRating, setMinRating] = useState(1);
  const shown = REVIEWS.filter((r) => r.rating >= minRating);
  const average = (
    REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length
  ).toFixed(1);

  return (
    <section className="reviews" data-product={productId}>
      <h2 className="detail-specs-title">Customer reviews</h2>
      <p className="reviews-avg">⭐ {average} average from {REVIEWS.length} reviews</p>

      <label className="reviews-filter">
        Show ratings of at least{" "}
        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}+
            </option>
          ))}
        </select>
      </label>

      <ul className="reviews-list">
        {shown.map((r) => (
          <li key={r.name} className="review">
            <strong>{r.name}</strong> · {"⭐".repeat(r.rating)}
            <p>{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}