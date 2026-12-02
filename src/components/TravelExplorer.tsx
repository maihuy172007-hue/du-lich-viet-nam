"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Compass,
  MapPin,
  Search,
  Star,
  ArrowRight,
  Database,
  Utensils,
  Sparkles,
} from "lucide-react";
import { REGIONS, SEED_DESTINATIONS } from "@/data/seedDestinations";
import { fetchDestinations } from "@/lib/travelService";
import { Destination, RegionId } from "@/types/travel";
import DestinationModal from "@/components/DestinationModal";
import AmbientSoundPlayer from "@/components/AmbientSoundPlayer";
import TravelAgenciesSection from "@/components/TravelAgenciesSection";

const REGION_BADGE: Record<RegionId, { label: string; cls: string }> = {
  bac: { label: "Miền Bắc", cls: "bg-teal-800/90 text-white" },
  trung: { label: "Miền Trung", cls: "bg-amber-700/90 text-white" },
  nam: { label: "Miền Nam", cls: "bg-emerald-800/90 text-white" },
};

export default function TravelExplorer() {
  const [destinations, setDestinations] =
    useState<Destination[]>(SEED_DESTINATIONS);
  const [dataSource, setDataSource] = useState<"firebase" | "local">("local");
  const [selectedRegion, setSelectedRegion] = useState<RegionId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDestination, setActiveDestination] =
    useState<Destination | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchDestinations().then((res) => {
      if (mounted) {
        setDestinations(res.destinations);
        setDataSource(res.source);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return destinations.filter((item) => {
      const matchRegion =
        selectedRegion === "all" || item.region === selectedRegion;
      if (!matchRegion) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.province.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.specialties.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [destinations, selectedRegion, searchQuery]);

  const handleSelectRegion = (region: RegionId) => {
    setSelectedRegion(region);
    const el = document.getElementById("kham-pha");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900">
      {/* Top Navbar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-stone-950/55 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5">
          <a href="#" className="flex items-center gap-2.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-stone-950 shadow-sm">
              <Compass className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight">
                Việt Nam 3 Miền
              </span>
              <span className="block text-[11px] text-amber-200/90">
                Cẩm nang du lịch Bắc – Trung – Nam
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-200">
            <a href="#ba-mien" className="hover:text-amber-300 transition">
              3 Miền đất nước
            </a>
            <a href="#kham-pha" className="hover:text-amber-300 transition">
              Điểm đến nổi bật
            </a>
            <a href="#cong-ty-du-lich" className="hover:text-amber-300 transition">
              Công ty du lịch
            </a>
            <a href="#thong-tin" className="hover:text-amber-300 transition">
              Về dự án
            </a>
          </nav>

          <AmbientSoundPlayer
            region={selectedRegion === "all" ? "bac" : selectedRegion}
            label="Âm hưởng ngũ cung Việt Nam"
            compact
          />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden pt-16">
        <img
          src="/images/hero-vietnam.jpg"
          alt="Vịnh Hạ Long – Việt Nam"
          className="absolute inset-0 h-full w-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/65 via-stone-950/45 to-[#faf8f5]" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-20 text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-amber-200 backdrop-blur-md">
            <Sparkles className="h-4 w-4" />
            Hành trình xuyên Việt từ Bắc chí Nam
          </span>

          <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.12] drop-shadow-sm">
            Khám phá vẻ đẹp{" "}
            <span className="text-amber-300">Du lịch 3 Miền</span> Việt Nam
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-stone-100/95 leading-relaxed">
            Từ núi non mây phủ Tây Bắc, phố cổ Hội An rực rỡ đèn lồng miền Trung
            đến sông nước miệt vườn và biển đảo ngọc phương Nam — trọn bộ lịch
            trình, ẩm thực, video và âm thanh bản địa.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-8 flex max-w-xl items-center rounded-full bg-white p-1.5 shadow-2xl">
            <Search className="ml-4 h-5 w-5 shrink-0 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm địa điểm hoặc món ngon (Hạ Long, Hội An, Phú Quốc, phở...)"
              className="w-full bg-transparent px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
            />
            <a
              href="#kham-pha"
              className="shrink-0 rounded-full bg-teal-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Khám phá
            </a>
          </div>

          {/* Quick Region Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRegion(r.id)}
                className="rounded-full border border-white/30 bg-stone-950/40 px-4 py-1.5 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition hover:bg-amber-500 hover:border-amber-400 hover:text-stone-950 cursor-pointer"
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Regions Showcase */}
      <section id="ba-mien" className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-800">
              Bản sắc vùng miền
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Ba miền – Một dải gấm hoa
            </h2>
          </div>
          <p className="max-w-md text-sm text-stone-600">
            Chọn một vùng miền để lọc nhanh các điểm đến tiêu biểu, ẩm thực đặc
            trưng và lắng nghe âm hưởng bản địa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REGIONS.map((region) => {
            const count = destinations.filter(
              (d) => d.region === region.id
            ).length;
            const isSelected = selectedRegion === region.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => handleSelectRegion(region.id)}
                className={`group relative h-80 overflow-hidden rounded-3xl text-left shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer ${
                  isSelected ? "ring-4 ring-amber-500" : ""
                }`}
              >
                <img
                  src={region.image}
                  alt={region.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${region.badgeClass}`}
                  >
                    {count} điểm đến
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    {region.tagline}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">{region.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-stone-200">
                    {region.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
                    Xem danh sách <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Destinations Explorer */}
      <section
        id="kham-pha"
        className="mx-auto max-w-7xl px-4 sm:px-6 py-12 pb-20"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Cẩm nang chi tiết
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
              Điểm đến nổi bật
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "Tất cả 3 miền" },
              { id: "bac", label: "Miền Bắc" },
              { id: "trung", label: "Miền Trung" },
              { id: "nam", label: "Miền Nam" },
            ].map((tab) => {
              const active = selectedRegion === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setSelectedRegion(tab.id as RegionId | "all")
                  }
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                    active
                      ? "bg-teal-900 text-white shadow-md"
                      : "bg-white text-stone-700 border border-stone-200 hover:border-teal-700"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredDestinations.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <p className="text-base font-medium text-stone-600">
              Không tìm thấy điểm đến phù hợp với từ khóa &ldquo;{searchQuery}
              &rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedRegion("all");
              }}
              className="mt-4 rounded-full bg-teal-900 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-800 cursor-pointer"
            >
              Xem lại tất cả
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredDestinations.map((dest) => {
              const badge = REGION_BADGE[dest.region];
              return (
                <article
                  key={dest.id}
                  onClick={() => setActiveDestination(dest)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />

                    <span
                      className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-xs font-bold ${badge.cls}`}
                    >
                      {badge.label}
                    </span>

                    <div className="absolute right-3.5 top-3.5 flex items-center gap-1 rounded-full bg-stone-950/65 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {dest.rating}
                    </div>

                    <div className="absolute bottom-3 left-3.5 flex items-center gap-1 text-xs font-medium text-white">
                      <MapPin className="h-3.5 w-3.5 text-amber-300" />
                      {dest.province}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-teal-900 transition">
                      {dest.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
                      {dest.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {dest.specialties.slice(0, 2).map((food) => (
                        <span
                          key={food}
                          className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900"
                        >
                          <Utensils className="h-3 w-3 text-amber-600" />
                          {food}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-5 flex items-center justify-between border-t border-stone-100 text-xs font-semibold text-teal-900">
                      <span>{dest.budgetPerDay}</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Xem chi tiết & Video <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Travel Agencies Section */}
      <TravelAgenciesSection />

      {/* Footer */}
      <footer
        id="thong-tin"
        className="border-t border-stone-200 bg-stone-950 text-stone-300"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-bold text-white">
              Việt Nam 3 Miền – Du lịch Bắc · Trung · Nam
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Xây dựng miễn phí với Next.js, GitHub, Firebase Firestore (Spark)
              và Vercel App.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
              dataSource === "firebase"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-amber-500/40 bg-amber-500/10 text-amber-200"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {dataSource === "firebase"
              ? "Đang kết nối Firebase Firestore"
              : "Chế độ Local (sẵn sàng kết nối Firebase)"}
          </div>
        </div>
      </footer>

      {/* Detail Modal */}
      {activeDestination && (
        <DestinationModal
          destination={activeDestination}
          onClose={() => setActiveDestination(null)}
        />
      )}
    </div>
  );
}
