import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

function StarRating({ value = 0 }) {
  const v = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  return (
    <div className="flex items-center gap-1" aria-label={`Rating ${v} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={`mask mask-star-2 w-4 h-4 ${i < v ? "bg-yellow-400" : "bg-base-300"}`}
        />
      ))}
    </div>
  );
}

const CounselorDetails = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch('/counselorData.JSON')
      .then(res => res.json())
      .then(data => setData(data))
  }, [])
  const { ID } = useParams();

  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState([]);

  const [expanded, setExpanded] = useState(false);

  const item = useMemo(() => {
    if (!Array.isArray(data)) return null;
    return data.find((d) => String(d.id) === String(ID)) || null;
  }, [data, ID]);

  if (!Array.isArray(data)) {
    return <div className="p-6 text-red-500">Loader did not return an array.</div>;
  }
  if (!item) {
    return <div className="p-6">Counselor not found for ID: {ID}</div>;
  }

  const {
    image,
    service_name,
    description,
    pricing,
    duration,
    counselor,
    rating = 0,
    details = "",
    category,
  } = item;

  const roundedRating = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  const shortBio = details.length > 220 ? `${details.slice(0, 220)}…` : details;

  const durationStr = String(duration || "");
  const [datePart, ...timeRest] = durationStr.split(" ");
  const timePart = timeRest.join(" ");

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments((prev) => [...prev, newComment.trim()]);
    setNewComment("");
  };

  return (
    <div>
      <div className="w-11/12 mx-auto py-8">
        <Header />

        <div className="max-w-5xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Image */}
          <div className="lg:col-span-5">
            <div className="card bg-base-100 border border-base-200 rounded-2xl overflow-hidden shadow-sm">
              <figure className="aspect-[4/3] bg-base-200">
                <img
                  src={image}
                  alt={counselor || service_name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1200&auto=format&fit=crop";
                  }}
                />
              </figure>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7">
            <article className="card bg-base-100 border border-base-200 rounded-2xl shadow-sm">
              <div className="card-body p-6 sm:p-8">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {category && <span className="badge badge-neutral">{category}</span>}
                  {/* <span className="badge badge-outline">ID: {id}</span> */}
                  <span className="badge badge-outline">⭐ {rating}</span>
                </div>

                {/* Title / Meta */}
                <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{service_name}</h1>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-base-content/80">
                  <span className="font-medium">{counselor}</span>
                  <span className="hidden sm:inline">•</span>
                  <StarRating value={roundedRating} />
                  <span className="text-xs">({rating})</span>
                </div>

                {/* Description */}
                {description && (
                  <p className="mt-4 text-base leading-relaxed text-base-content/80">
                    {description}
                  </p>
                )}

                {/* Counselor Bio */}
                {details && (
                  <div className="mt-5">
                    <h3 className="text-lg font-semibold">Counselor Bio</h3>
                    <p className="mt-1 text-sm leading-relaxed text-base-content/80">
                      {expanded ? details : shortBio}
                    </p>
                    {details.length > 220 && (
                      <button
                        type="button"
                        className="link link-primary mt-2"
                        onClick={() => setExpanded((s) => !s)}
                        aria-expanded={expanded}
                      >
                        {expanded ? "Show less" : "Read more"}
                      </button>
                    )}
                  </div>
                )}

                {/* Schedule section */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold">Schedule</h3>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="w-full h-12 border border-base-300 rounded-full px-4 inline-flex items-center gap-2">
                      <span>🗓</span>
                      <span className="font-medium">{datePart || durationStr}</span>
                    </div>
                    <div className="w-full h-12 border border-base-300 rounded-full px-4 inline-flex items-center gap-2">
                      <span>⏰</span>
                      <span className="whitespace-nowrap truncate">
                        {timePart || (datePart ? "" : durationStr)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Meta buttons (schedule removed) */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <button type="button" className="btn btn-outline w-full h-12 justify-center gap-2">
                    <span>💵</span>
                    <span>Price: </span>
                    <span className="font-semibold">{pricing}</span>
                  </button>

                  <button type="button" className="btn btn-success w-full h-12 justify-center gap-2">
                    <span className="text-lg">🎯</span>
                    <span className="truncate text-blue-800 text-lg">Book Now</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="max-w-5xl mx-auto mt-10">
          <h2 className="text-xl font-semibold mb-3">Share your thought with us</h2>

          {/* Comment Form */}
          <form onSubmit={handleSubmitFeedback} className="flex flex-col gap-3">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write your feedback here..."
              className="textarea textarea-bordered w-full"
              rows={3}
            />
            <div className="flex items-center gap-3">
              <button type="submit" className="btn btn-primary">Submit</button>
              <span className="text-sm text-base-content/60">
                {newComment.trim().length}/500
              </span>
            </div>
          </form>

          {/* Render Comments */}
          <div className="mt-6 space-y-3">
            {comments.length > 0 && <h3 className="text-lg font-semibold">All Feedbacks:</h3>}
            {comments.map((c, index) => (
              <div
                key={index}
                className="p-3 rounded-lg border border-base-300 bg-base-200"
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default CounselorDetails;
