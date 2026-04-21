
import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";

const ReviewModal = ({ productId, onClose }) => {
  const { axios, user } = useAppContext();
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  const submitReview = async () => {
    await axios.post("/api/review/add", {
      productId,
      text,
      rating,
      name: user.name
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-80">
        <h2 className="text-lg font-medium mb-2">Add Review</h2>

        <textarea
          className="border w-full p-2 mb-2"
          placeholder="Write review..."
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="border w-full p-2 mb-3"
        />

        <button
          onClick={submitReview}
          className="bg-black text-white px-4 py-2 w-full"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default ReviewModal;