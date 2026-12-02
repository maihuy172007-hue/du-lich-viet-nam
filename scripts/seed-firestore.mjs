import fs from "node:fs";
import path from "node:path";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// Đọc .env.local nếu có
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx > 0) {
      const key = trimmed.slice(0, idx).trim();
      const value = trimmed.slice(idx + 1).trim();
      if (!process.env[key]) process.env[key] = value;
    }
  }
}

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error("Thiếu cấu hình NEXT_PUBLIC_FIREBASE_* trong .env.local!");
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Nạp dữ liệu từ file JSON được xuất hoặc import động
const seedFile = path.resolve(process.cwd(), "scripts", "seed-data.json");
const seedData = JSON.parse(fs.readFileSync(seedFile, "utf8"));

async function main() {
  console.log(`Đang đẩy ${seedData.destinations.length} địa điểm lên Firebase Firestore (${firebaseConfig.projectId})...`);
  for (const dest of seedData.destinations) {
    await setDoc(doc(db, "destinations", dest.id), dest);
    console.log(`  ✓ ${dest.name}`);
  }

  console.log(`Đang đẩy ${seedData.reviews.length} đánh giá mẫu...`);
  for (const rev of seedData.reviews) {
    await setDoc(doc(db, "reviews", rev.id), rev);
    console.log(`  ✓ Đánh giá của ${rev.author}`);
  }

  console.log("Hoàn tất đẩy database lên Firebase Firestore!");
  process.exit(0);
}

main().catch((err) => {
  console.error("Lỗi khi đẩy dữ liệu lên Firestore:", err);
  process.exit(1);
});
