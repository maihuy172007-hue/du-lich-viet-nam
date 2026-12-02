import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { SEED_DESTINATIONS, SEED_REVIEWS } from "@/data/seedDestinations";
import { Destination, Review } from "@/types/travel";

const LOCAL_REVIEWS_KEY = "vn_travel_local_reviews_v1";

export interface DestinationsResult {
  destinations: Destination[];
  source: "firebase" | "local";
}

export async function fetchDestinations(): Promise<DestinationsResult> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, "destinations"));
      if (!snap.empty) {
        const items = snap.docs.map((doc) => ({
          ...(doc.data() as Destination),
          id: doc.id,
        }));
        return { destinations: items, source: "firebase" };
      }
    } catch (error) {
      console.warn("Không thể đọc Firestore, dùng dữ liệu dự phòng Local:", error);
    }
  }
  return { destinations: SEED_DESTINATIONS, source: "local" };
}

export async function fetchReviews(destinationId: string): Promise<Review[]> {
  if (isFirebaseConfigured && db) {
    try {
      const q = query(
        collection(db, "reviews"),
        where("destinationId", "==", destinationId),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      return snap.docs.map((doc) => {
        const data = doc.data();
        const createdAt =
          data.createdAt instanceof Timestamp
            ? data.createdAt.toDate().toISOString()
            : typeof data.createdAt === "string"
            ? data.createdAt
            : new Date().toISOString();
        return {
          id: doc.id,
          destinationId: data.destinationId,
          author: data.author,
          rating: Number(data.rating) || 5,
          comment: data.comment,
          createdAt,
        };
      });
    } catch (error) {
      console.warn("Lỗi đọc đánh giá từ Firestore, chuyển sang Local:", error);
    }
  }

  // Local fallback
  const saved = getLocalReviews();
  return [...saved, ...SEED_REVIEWS].filter(
    (r) => r.destinationId === destinationId
  );
}

export async function submitReview(input: {
  destinationId: string;
  author: string;
  rating: number;
  comment: string;
}): Promise<{ review: Review; savedTo: "firebase" | "local" }> {
  const cleanAuthor = input.author.trim() || "Du khách ẩn danh";
  const cleanComment = input.comment.trim();

  if (isFirebaseConfigured && db) {
    try {
      const docRef = await addDoc(collection(db, "reviews"), {
        destinationId: input.destinationId,
        author: cleanAuthor,
        rating: input.rating,
        comment: cleanComment,
        createdAt: serverTimestamp(),
      });
      return {
        review: {
          id: docRef.id,
          destinationId: input.destinationId,
          author: cleanAuthor,
          rating: input.rating,
          comment: cleanComment,
          createdAt: new Date().toISOString(),
        },
        savedTo: "firebase",
      };
    } catch (error) {
      console.warn("Lỗi lưu đánh giá lên Firestore, lưu tạm Local:", error);
    }
  }

  const newReview: Review = {
    id: `local-${Date.now()}`,
    destinationId: input.destinationId,
    author: cleanAuthor,
    rating: input.rating,
    comment: cleanComment,
    createdAt: new Date().toISOString(),
  };
  const existing = getLocalReviews();
  if (typeof window !== "undefined") {
    localStorage.setItem(
      LOCAL_REVIEWS_KEY,
      JSON.stringify([newReview, ...existing])
    );
  }
  return { review: newReview, savedTo: "local" };
}

function getLocalReviews(): Review[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY);
    return raw ? (JSON.parse(raw) as Review[]) : [];
  } catch {
    return [];
  }
}
