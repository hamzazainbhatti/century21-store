export default function RatingStars({ rating = 0 }) {
  return (
    <div className="flex text-2xl">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= rating ? "text-stars-filled" : "text-stars-empty"}
        >
          ★
        </span>
      ))}
    </div>
  );
}
