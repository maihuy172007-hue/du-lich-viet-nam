"use client";

import { useEffect, useState } from "react";
import {
  X,
  MapPin,
  Calendar,
  Wallet,
  Star,
  Utensils,
  Sparkles,
  PlayCircle,
  MessageSquare,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Destination, Review } from "@/types/travel";
import { fetchReviews, submitReview } from "@/lib/travelService";
import AmbientSoundPlayer from "@/components/AmbientSoundPlayer";

interface DestinationModalProps {
  destination: Destination;
  onClose: () => void;
}

const REGION_LABELS = {
  bac: "Miền Bắc",
  trung: "Miền Trung",
  nam: "Miền Nam",
};

export default function DestinationModal({
  destination,
  onClose,
}: DestinationModalProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "itinerary" | "media" | "reviews"
  >("overview");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    let active = true;
    setLoadingReviews(true);
    fetchReviews(destination.id).then((list) => {
      if (active) {
        setReviews(list);
        setLoadingReviews(false);
      }
    });
    return () => {
      active = false;
    };
  }, [destination.id]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    setSubmitMessage(null);
    const result = await submitReview({
      destinationId: destination.id,
      author,
      rating,
      comment,
    });
    setReviews((prev) => [result.review, ...prev]);
    setAuthor("");
    setRating(5);
    setComment("");
    setSubmitting(false);
    setSubmitMessage(
      result.savedTo === "firebase"
        ? "Đã lưu đánh giá lên Firebase Firestore!"
        : "Đã lưu đánh giá tạm trên trình duyệt (sẽ đồng bộ khi kết nối Firebase)."
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#faf8f5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image */}
        <div className="relative h-56 sm:h-72 w-full shrink-0 overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-black/75 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-amber-500 px-3 py-0.5 text-xs font-bold text-stone-950">
                  {REGION_LABELS[destination.region]}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-xs backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5" />
                  {destination.province}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {destination.name}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur-md">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-bold">{destination.rating}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-stone-200 bg-white px-5 pt-2">
          {[
            { id: "overview", label: "Tổng quan & Ẩm thực", icon: Sparkles },
            { id: "itinerary", label: "Lịch trình gợi ý", icon: Calendar },
            { id: "media", label: "Video & Âm thanh", icon: PlayCircle },
            {
              id: "reviews",
              label: `Đánh giá (${reviews.length})`,
              icon: MessageSquare,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setActiveTab(
                    tab.id as "overview" | "itinerary" | "media" | "reviews"
                  )
                }
                className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "border-teal-800 text-teal-900"
                    : "border-transparent text-stone-500 hover:text-stone-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {activeTab === "overview" && (
            <>
              <p className="text-base leading-relaxed text-stone-700">
                {destination.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-stone-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
                    <Calendar className="h-4 w-4" /> Thời điểm đẹp nhất
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-stone-800">
                    {destination.bestTime}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
                    <Wallet className="h-4 w-4" /> Chi phí tham khảo / ngày
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-stone-800">
                    {destination.budgetPerDay}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-stone-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-stone-900">
                    <Sparkles className="h-4 w-4 text-teal-700" /> Điểm tham quan
                    nổi bật
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {destination.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-stone-700"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-stone-900">
                    <Utensils className="h-4 w-4 text-amber-600" /> Ẩm thực nhất
                    định phải thử
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {destination.specialties.map((food) => (
                      <span
                        key={food}
                        className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-900"
                      >
                        {food}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "itinerary" && (
            <div className="space-y-4">
              {destination.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-teal-900 px-3 py-1 text-xs font-bold text-white">
                      {day.day}
                    </span>
                    <h3 className="text-base font-bold text-stone-900">
                      {day.title}
                    </h3>
                  </div>
                  <ul className="mt-3.5 space-y-2.5 border-l-2 border-teal-100 pl-4">
                    {day.activities.map((act) => (
                      <li
                        key={act}
                        className="text-sm leading-relaxed text-stone-700"
                      >
                        {act}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === "media" && (
            <div className="space-y-5">
              <AmbientSoundPlayer
                region={destination.region}
                label={destination.soundLabel}
                audioUrl={destination.audioUrl}
              />

              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-stone-800">
                  Video khám phá {destination.province}
                </h3>
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 shadow-inner">
                  <iframe
                    src={destination.videoEmbedUrl}
                    title={`Video du lịch ${destination.name}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              <form
                onSubmit={handleSubmitReview}
                className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4"
              >
                <h3 className="text-base font-bold text-stone-900">
                  Chia sẻ cảm nhận của bạn
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Tên của bạn
                    </label>
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Ví dụ: Minh Huy"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900 focus:border-teal-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Đánh giá
                    </label>
                    <div className="flex items-center gap-1.5 py-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="cursor-pointer transition hover:scale-110"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-stone-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    Cảm nhận về địa điểm này
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Chia sẻ trải nghiệm, món ăn ngon hoặc mẹo du lịch hữu ích..."
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-teal-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Đang gửi..." : "Gửi đánh giá"}
                  </button>

                  {submitMessage && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800">
                      <CheckCircle2 className="h-4 w-4" />
                      {submitMessage}
                    </span>
                  )}
                </div>
              </form>

              <div className="space-y-3">
                {loadingReviews ? (
                  <p className="text-sm text-stone-500">Đang tải đánh giá...</p>
                ) : reviews.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-stone-300 p-6 text-center text-sm text-stone-500">
                    Chưa có đánh giá nào cho địa điểm này. Hãy là người đầu tiên
                    chia sẻ nhé!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-stone-200 bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-stone-900">
                          {rev.author}
                        </p>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-stone-700">
                        {rev.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
