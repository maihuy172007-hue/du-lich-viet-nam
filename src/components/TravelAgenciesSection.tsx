"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Phone,
  Scale,
  Star,
  X,
} from "lucide-react";
import { TOUR_STYLE_LABELS, TRAVEL_AGENCIES } from "@/data/travelAgencies";
import { RegionId, TourStyle, TravelAgency } from "@/types/travel";

export default function TravelAgenciesSection() {
  const [regionFilter, setRegionFilter] = useState<RegionId | "all">("all");
  const [styleFilter, setStyleFilter] = useState<TourStyle | "all">("all");
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filteredAgencies = useMemo(() => {
    return TRAVEL_AGENCIES.filter((agency) => {
      const matchRegion =
        regionFilter === "all" || agency.regions.includes(regionFilter);
      const matchStyle =
        styleFilter === "all" || agency.styles.includes(styleFilter);
      return matchRegion && matchStyle;
    });
  }, [regionFilter, styleFilter]);

  const comparedAgencies: TravelAgency[] = useMemo(
    () =>
      compareIds
        .map((id) => TRAVEL_AGENCIES.find((a) => a.id === id))
        .filter((a): a is TravelAgency => Boolean(a)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <section
      id="cong-ty-du-lich"
      className="border-t border-stone-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-800">
              <Building2 className="h-4 w-4" />
              Đối tác lữ hành gợi ý
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Công ty du lịch uy tín
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-stone-600">
              Lọc theo vùng miền, phong cách chuyến đi hoặc chọn tối đa{" "}
              <strong className="text-stone-800">3 công ty</strong> để so sánh
              giá và quyền lợi trực tiếp trước khi đặt tour.
            </p>
          </div>

          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="self-start lg:self-auto inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" /> Xóa danh sách so sánh (
              {compareIds.length}/3)
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 rounded-2xl border border-stone-200 bg-[#faf8f5] p-4">
          <div className="flex-1">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              Khu vực hoạt động
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "Tất cả 3 miền" },
                { id: "bac", label: "Miền Bắc" },
                { id: "trung", label: "Miền Trung" },
                { id: "nam", label: "Miền Nam" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRegionFilter(opt.id as RegionId | "all")}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    regionFilter === opt.id
                      ? "bg-teal-900 text-white shadow-sm"
                      : "bg-white text-stone-700 border border-stone-200 hover:border-teal-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              Phong cách tour
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStyleFilter("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  styleFilter === "all"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "bg-white text-stone-700 border border-stone-200 hover:border-amber-600"
                }`}
              >
                Tất cả phong cách
              </button>
              {(Object.keys(TOUR_STYLE_LABELS) as TourStyle[]).map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setStyleFilter(style)}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    styleFilter === style
                      ? "bg-amber-600 text-white shadow-sm"
                      : "bg-white text-stone-700 border border-stone-200 hover:border-amber-600"
                  }`}
                >
                  {TOUR_STYLE_LABELS[style]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        {comparedAgencies.length >= 2 && (
          <div className="mb-10 overflow-hidden rounded-3xl border border-teal-200 bg-teal-50/40 p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-teal-950">
                <Scale className="h-5 w-5 text-teal-700" />
                Bảng so sánh nhanh ({comparedAgencies.length} công ty)
              </h3>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
              >
                Đóng bảng so sánh
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-teal-200 text-stone-700">
                    <th className="py-2.5 pr-4 font-bold">Tiêu chí</th>
                    {comparedAgencies.map((a) => (
                      <th key={a.id} className="py-2.5 px-3 font-bold text-teal-950">
                        {a.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-teal-100 text-stone-700">
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Khu vực</td>
                    {comparedAgencies.map((a) => (
                      <td key={a.id} className="py-2.5 px-3">
                        {a.regionLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Mức giá tham khảo</td>
                    {comparedAgencies.map((a) => (
                      <td key={a.id} className="py-2.5 px-3 font-semibold text-amber-800">
                        {a.priceRange}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Đánh giá</td>
                    {comparedAgencies.map((a) => (
                      <td key={a.id} className="py-2.5 px-3">
                        ★ {a.rating} ({a.reviewCount} lượt)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Điểm mạnh</td>
                    {comparedAgencies.map((a) => (
                      <td key={a.id} className="py-2.5 px-3">
                        {a.perks.join(" · ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Hotline</td>
                    {comparedAgencies.map((a) => (
                      <td key={a.id} className="py-2.5 px-3 font-medium">
                        {a.hotline}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Agencies Grid */}
        {filteredAgencies.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-stone-300 bg-[#faf8f5] p-10 text-center">
            <p className="text-sm font-medium text-stone-600">
              Không có công ty du lịch nào khớp cả 2 bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={() => {
                setRegionFilter("all");
                setStyleFilter("all");
              }}
              className="mt-3 rounded-full bg-teal-900 px-5 py-2 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
            >
              Xem tất cả công ty
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgencies.map((agency) => {
              const isCompared = compareIds.includes(agency.id);
              return (
                <div
                  key={agency.id}
                  className={`flex flex-col rounded-3xl border p-6 transition-all duration-300 hover:shadow-xl ${
                    isCompared
                      ? "border-teal-600 bg-teal-50/30 ring-2 ring-teal-500/30"
                      : "border-stone-200 bg-[#faf8f5]"
                  }`}
                >
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-900/10 px-2.5 py-0.5 text-[11px] font-bold text-teal-900">
                        <MapPin className="h-3 w-3" />
                        {agency.regionLabel}
                      </span>
                      <h3 className="mt-2 text-xl font-bold text-stone-900">
                        {agency.name}
                      </h3>
                      <p className="text-xs font-medium text-amber-700">
                        {agency.shortTag}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-stone-800 shadow-sm border border-stone-200">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {agency.rating}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {agency.description}
                  </p>

                  {/* Style badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {agency.styles.map((st) => (
                      <span
                        key={st}
                        className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900"
                      >
                        {TOUR_STYLE_LABELS[st]}
                      </span>
                    ))}
                  </div>

                  {/* Featured Tours */}
                  <div className="mt-4 rounded-2xl bg-white p-3.5 border border-stone-200/70">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Tour tiêu biểu
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {agency.featuredTours.map((tour) => (
                        <li
                          key={tour}
                          className="flex items-start gap-1.5 text-xs text-stone-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                          <span>{tour}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Actions */}
                  <div className="mt-auto pt-5">
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <span className="text-stone-500">Giá tham khảo</span>
                      <span className="font-bold text-stone-900">
                        {agency.priceRange}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={agency.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-teal-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-800"
                      >
                        Xem website <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      <a
                        href={`tel:${agency.hotline.replace(/\s+/g, "")}`}
                        className="inline-flex items-center justify-center gap-1 rounded-full border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-100"
                        title={`Gọi ${agency.hotline}`}
                      >
                        <Phone className="h-3.5 w-3.5 text-teal-800" />
                        {agency.hotline}
                      </a>

                      <button
                        type="button"
                        onClick={() => toggleCompare(agency.id)}
                        className={`inline-flex items-center justify-center gap-1 rounded-full px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                          isCompared
                            ? "bg-amber-500 text-stone-950"
                            : "border border-stone-300 bg-white text-stone-700 hover:border-teal-700"
                        }`}
                      >
                        <Scale className="h-3.5 w-3.5" />
                        {isCompared ? "Đã chọn" : "So sánh"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
