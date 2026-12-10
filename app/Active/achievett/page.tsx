"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Heart, Layers, Sparkles, Trophy } from "lucide-react";
import { LocalizedContent } from "@/app/language";

type AchievementItem = {
  text: string;
  image?: string;
};

type AchievementGroup = {
  category: string;
  icon: React.ReactNode;
  images: string[];
  items: AchievementItem[];
};

const achievementGroups: AchievementGroup[] = [
  {
    category: "Học thuật & Giải thưởng",
    icon: <Trophy size={22} />,
    images: [
      "/picture/khenthuong/giải nhì.jpg",
      "/picture/khenthuong/nhifrontend.jpg",
      "/picture/khenthuong/xs2022_2026.jpg",
      "/picture/khenthuong/z6175101305816_15d59e4c6bb93a6db577f1ed26dc75dc.jpg",
      "/picture/khenthuong/sv5t2024.jpg",
      "/picture/khenthuong/xs2024-2025.jpg",
    ],
    items: [
      {
        text: "Giải Nhì SPIT Front-End 2024",
        image: "/picture/khenthuong/nhifrontend.jpg",
      },
      {
        text: "Giải Nhì bảng Sinh viên – Phần thi Sản phẩm sáng tạo CNTT, Hue-ICT Challenge 2026",
        image: "/picture/khenthuong/giải nhì.jpg",
      },
      {
        text: "Sinh viên Xuất sắc (2022–2026)",
        image: "/picture/khenthuong/xs2022_2026.jpg",
      },
      {
        text: "Sinh viên Giỏi năm học 2022–2023",
        image: "/picture/khenthuong/g2023.jpg",
      },
      {
        text: "Sinh viên Giỏi năm học 2023–2024",
        image: "/picture/khenthuong/g2023-2024.jpg",
      },
      {
        text: "Sinh viên Xuất sắc năm học 2024–2025",
        image: "/picture/khenthuong/xs2024-2025.jpg",
      },
      {
        text: "Danh hiệu “Sinh viên 5 tốt” năm 2023",
        image:
          "/picture/khenthuong/z6175101305816_15d59e4c6bb93a6db577f1ed26dc75dc.jpg",
      },
      {
        text: "Danh hiệu “Sinh viên 5 tốt” năm 2024",
        image: "/picture/khenthuong/sv5t2024.jpg",
      },
      {
        text: "Học bổng 5 kỳ liên tiếp",
        image: "/picture/khenthuong/hb2.jpg",
      },
    ],
  },
  {
    category: "Hoạt động & Cộng đồng",
    icon: <Heart size={22} />,
    images: [
      "/picture/khenthuong/tctgclbht.jpg",
      "/picture/khenthuong/tnvicpc.jpg",
      "/picture/khenthuong/doan.jpg",
      "/picture/khenthuong/clbhtlt.jpg",
      "/picture/khenthuong/hientoc.jpg",
    ],
    items: [
      {
        text: "Giấy khen: Thành tích xuất sắc trong hoạt động CLB Hỗ trợ Lập trình, nhiệm kỳ 2024–2025",
        image: "/picture/khenthuong/tctgclbht.jpg",
      },
      {
        text: "Giấy khen: Thành tích xuất sắc trong hoạt động CLB Hỗ trợ Lập trình, nhiệm kỳ 2025–2026",
      },
      {
        text: "Cộng tác viên Kỳ thi Lập trình Sinh viên Khoa Công nghệ thông tin – ICPC IT HUSC 2026",
        image: "/picture/khenthuong/tnvicpc.jpg",
      },
      {
        text: "Giấy khen: Thành tích xuất sắc trong công tác Đoàn và phong trào thanh niên trường học năm học 2024–2025",
        image: "/picture/khenthuong/doan.jpg",
      },
      {
        text: "Thành viên tích cực CLB HTLT",
        image: "/picture/khenthuong/clbhtlt.jpg",
      },
      {
        text: "Hiến tóc vì cộng đồng",
        image: "/picture/khenthuong/hientoc.jpg",
      },
      {
        text: "Hỗ trợ công tác nhập học cho tân sinh viên K47 năm 2023",
        image: "/picture/khenthuong/tichcuc.jpg",
      },
    ],
  },
];

const petalPositions = ["8%", "24%", "43%", "61%", "79%", "94%"];

export default function EnhancedBloomingGallery() {
  const totalAchievements = achievementGroups.reduce(
    (total, group) => total + group.items.length,
    0
  );
  const totalPhotos = achievementGroups.reduce(
    (total, group) => total + group.images.length,
    0
  );

  return (
    <LocalizedContent>
    <section
      className="relative isolate overflow-hidden bg-[#fffcfb] px-4 py-16 sm:px-6 md:px-12 md:py-24"
      style={{
        backgroundImage: "url('/picture/anhcv/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#fff9fa]/45 backdrop-blur-[2px]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {petalPositions.map((left, index) => (
          <motion.span
            key={left}
            whileInView={{
              y: ["-8vh", "105vh"],
              x: [0, index % 2 === 0 ? 28 : -28, 0],
              rotate: [0, index % 2 === 0 ? 180 : -180],
            }}
            viewport={{ once: false }}
            transition={{
              duration: 22 + index * 2,
              delay: index * 1.4,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 text-lg opacity-15 md:text-2xl"
            style={{ left }}
          >
            {index % 2 === 0 ? "🌸" : "🍃"}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="relative mx-auto mb-10 w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#fff0f2] via-[#f8e6e5] to-[#f8efe9] px-6 py-7 text-[#422f27] shadow-[0_28px_70px_rgba(181,61,84,0.12)] sm:px-8 sm:py-9 md:mb-10 md:rounded-[2.25rem] md:px-10 md:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-14 select-none text-[130px] font-black leading-none tracking-tighter text-[#422f27]/[0.045] sm:text-[180px]"
          >
            01—02
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-[23%] h-72 w-72 rounded-full bg-[#d85165]/15 blur-[90px]"
          />

          <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] xl:items-center xl:gap-10">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d85165]/20 bg-white/70 px-4 py-2 backdrop-blur">
                <Sparkles size={14} className="text-[#b53d54]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#9b4657] sm:text-[10px]">
                  Hồ sơ dấu ấn cá nhân
                </span>
              </div>
              <h2 className="text-4xl font-black leading-tight tracking-tighter text-[#5c4033] drop-shadow-sm sm:text-5xl md:text-6xl">
                Thành tích
                <br />
                <span className="bg-gradient-to-r from-[#d85165] via-[#ff8a9a] to-[#d85165] bg-clip-text text-transparent">
                  đáng nhớ.
                </span>
              </h2>
              <div
                aria-hidden="true"
                className="mt-5 h-1.5 w-28 overflow-hidden rounded-full bg-[#d85165]"
              >
                <motion.div
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "100%" }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-full w-full bg-white/50"
                />
              </div>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#5c4033]/75 sm:text-base">
                Từ những nỗ lực trong học tập đến các hoạt động sẻ chia — mỗi
                dấu mốc đều là một phần trong hành trình trưởng thành của mình.
              </p>
            </div>

            <div className="relative mx-auto grid w-full max-w-[360px] gap-3 xl:ml-auto xl:mr-0">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex min-h-[112px] flex-col justify-center rounded-[1.4rem] border border-white/85 border-l-4 border-l-[#d85165] bg-white/80 p-4 shadow-sm backdrop-blur transition-transform duration-300 hover:-translate-y-1">
                  <span className="block text-4xl font-black tracking-tight text-[#b53d54] sm:text-5xl">
                    {String(totalAchievements).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.16em] text-[#9b7563] sm:text-[10px]">
                    dấu mốc
                  </span>
                </div>
                <div className="relative flex min-h-[112px] flex-col justify-center overflow-hidden rounded-[1.4rem] border border-[#e8b3bf]/70 bg-gradient-to-br from-[#fff1f4] to-[#f8dfe5] p-4 shadow-sm backdrop-blur transition-transform duration-300 hover:-translate-y-1">
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/75 text-[#b53d54]"
                  >
                    <Sparkles size={14} />
                  </span>
                  <span className="block text-4xl font-black tracking-tight text-[#b53d54] sm:text-5xl">
                    {String(totalPhotos).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.16em] text-[#9b7563] sm:text-[10px]">
                    dấu ấn tiêu biểu
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#b53d54]/35 to-transparent sm:left-9 sm:right-9 md:left-14 md:right-14" />
        </header>

        <div className="space-y-7">
          {achievementGroups.map((group, groupIndex) => {
            const isBlush = groupIndex % 2 === 1;
            const shouldScrollAchievements = group.items.length > 5;

            return (
              <article
                key={group.category}
                className={`relative grid overflow-hidden rounded-[2rem] border p-5 text-[#422f27] backdrop-blur-xl sm:p-7 md:rounded-[2.5rem] md:p-9 lg:grid-cols-2 lg:items-center lg:gap-10 ${
                  isBlush
                    ? "border-[#e9aeba] bg-gradient-to-br from-[#ffe7ed] via-[#fff1f4] to-[#f6d5de] shadow-[0_22px_60px_rgba(216,81,101,0.16)]"
                    : "border-[#e8cfb4] bg-gradient-to-br from-[#fff5e8] via-[#fffaf4] to-[#f5e4d7] shadow-[0_22px_60px_rgba(144,93,56,0.14)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 text-[180px] font-black leading-none tracking-tighter ${
                    groupIndex % 2 === 1
                      ? "-right-3 text-[#d85165]/[0.055]"
                      : "-left-3 text-[#d85165]/[0.045]"
                  }`}
                >
                  0{groupIndex + 1}
                </span>

                <div
                  className={`relative z-10 ${
                    groupIndex % 2 === 1 ? "order-1 lg:order-2" : "order-1"
                  }`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="text-xs font-black tracking-[0.2em] text-[#d85165]">
                      0{groupIndex + 1}
                    </span>
                    <span className="h-px w-10 bg-[#d85165]/50" />
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9b7563]">
                      Chapter 0{groupIndex + 1}
                    </span>
                  </div>

                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/80 text-[#b53d54]">
                      {group.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9b7563]">
                        {String(group.items.length).padStart(2, "0")} thành tựu
                      </p>
                    </div>
                  </div>

                  <ol
                    tabIndex={shouldScrollAchievements ? 0 : undefined}
                    aria-label={
                      shouldScrollAchievements
                        ? `Danh sách ${group.category}`
                        : undefined
                    }
                    className={`divide-y divide-[#422f27]/10 ${
                      shouldScrollAchievements
                        ? "achievement-scrollbar max-h-[55vh] overflow-y-auto overscroll-contain pr-2 focus-visible:rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d85165] sm:max-h-[460px]"
                        : ""
                    }`}
                  >
                    {group.items.map((item, itemIndex) => (
                      <li
                        key={item.text}
                        className="group/row flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                      >
                        <span className="w-8 shrink-0 font-mono text-xs font-bold text-[#d85165]/80">
                          {String(itemIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-sm font-semibold leading-6">
                          {item.text}
                        </span>
                        {item.image && (
                          <a
                            href={item.image}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Mở ảnh minh chứng: ${item.text}`}
                            className="group/proof relative h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-[#d85165]/20 bg-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d85165] sm:h-14 sm:w-16"
                          >
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              loading="eager"
                              sizes="64px"
                              className="object-cover transition-transform duration-300 group-hover/proof:scale-110"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-[#422f27]/0 text-white transition-colors group-hover/proof:bg-[#422f27]/35">
                              <ExternalLink
                                size={14}
                                className="opacity-0 transition-opacity group-hover/proof:opacity-100"
                              />
                            </span>
                          </a>
                        )}
                        <Sparkles
                          size={14}
                          className="shrink-0 text-[#d85165]/45 transition-transform duration-300 group-hover/row:rotate-45"
                        />
                      </li>
                    ))}
                  </ol>
                </div>

                <div
                  className={`relative order-2 mt-8 lg:mt-0 ${
                    groupIndex % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div
                    className={`absolute -inset-3 rounded-[1.8rem] ${
                      isBlush ? "bg-[#d85165]/[0.06]" : "bg-[#f2cbd4]/[0.12]"
                    }`}
                  />
                  <div className="relative grid min-h-[310px] grid-cols-2 auto-rows-[52px] gap-2 sm:min-h-[390px] sm:grid-cols-6 sm:auto-rows-[58px] sm:gap-3">
                    {group.images.map((image, imageIndex) => {
                      const highlightFiveGood =
                        groupIndex === 0 &&
                        (imageIndex === 3 || imageIndex === 4);
                      const additionalWideHighlight =
                        groupIndex === 0 && imageIndex === 5;

                      return (
                        <motion.figure
                          key={image}
                          whileHover={{ scale: 1.04, rotate: 0, zIndex: 30 }}
                          className={`group/photo relative overflow-hidden rounded-[1.2rem] border-[4px] border-white bg-white shadow-[0_12px_28px_rgba(35,24,20,0.2)] ${
                            imageIndex === 0
                              ? "col-span-2 row-span-2 sm:col-span-4 sm:row-span-4"
                              : imageIndex === 1
                                ? "col-span-1 row-span-2 sm:col-span-2 sm:row-span-3"
                                : highlightFiveGood
                                  ? "col-span-1 row-span-4 sm:col-span-2 sm:row-span-4"
                                  : additionalWideHighlight
                                    ? "col-span-1 row-span-2 sm:col-start-5 sm:row-start-6 sm:col-span-2 sm:row-span-2"
                                    : "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2"
                          }`}
                          style={{
                            rotate: imageIndex % 2 === 0 ? -1.2 : 1.2,
                          }}
                        >
                          <Image
                            src={image}
                            alt={`${group.category} - dấu ấn nổi bật ${imageIndex + 1}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className="bg-[#fffaf6] object-contain p-2"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#422f27]/35 via-transparent to-transparent opacity-70 transition-opacity group-hover/photo:opacity-20" />
                          {imageIndex === 0 && (
                            <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-[#422f27]/60 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur">
                              Dấu ấn nổi bật
                            </span>
                          )}
                        </motion.figure>
                      );
                    })}

                    <div className="pointer-events-none absolute bottom-2 right-2 z-20 flex items-center gap-2 rounded-xl border border-white/20 bg-[#422f27]/90 px-3 py-2 text-[9px] font-black uppercase tracking-[0.14em] text-white shadow-xl backdrop-blur-md sm:bottom-3 sm:right-3">
                      <Layers size={13} className="text-[#d85165]" />
                      {group.images.length} dấu ấn tiêu biểu
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    </LocalizedContent>
  );
}
