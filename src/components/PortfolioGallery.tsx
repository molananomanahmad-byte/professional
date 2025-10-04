import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import ThumbnailDetail from "./ThumbnailDetail";

interface PortfolioGalleryProps {
  category?: string;
}

export default function PortfolioGallery({
  category = "ALL",
}: PortfolioGalleryProps) {
  const [pausedRow1, setPausedRow1] = useState(false);
  const [pausedRow2, setPausedRow2] = useState(false);
  const controls1 = useAnimation();
  const controls2 = useAnimation();

  // Real thumbnail data with provided image links
  const thumbnails = [
    {
      id: 1,
      image: "https://i.imgur.com/MYvrSex.jpeg",
      category: "YOUTUBE",
    },
    {
      id: 2,
      image: "https://i.imgur.com/X1pvNYZ.png",
      category: "YOUTUBE",
    },
    {
      id: 3,
      image: "https://i.imgur.com/5wsefuV.png",
      category: "GAMING",
    },
    {
      id: 4,
      image: "https://i.imgur.com/TeUpIhg.jpeg",
      category: "BUSINESS",
    },
    {
      id: 5,
      image: "https://i.imgur.com/p9psBVT.jpeg",
      category: "GAMING",
    },
    {
      id: 6,
      image: "https://i.imgur.com/Kor4VVA.jpeg",
      category: "YOUTUBE",
    },
    {
      id: 7,
      image: "https://i.imgur.com/wT9pGx6.jpeg",
      category: "LIFESTYLE",
    },
    {
      id: 8,
      image: "https://i.imgur.com/RUEnaxJ.jpeg",
      category: "BUSINESS",
    },
    {
      id: 9,
      image: "https://i.imgur.com/qxUUBGn.jpeg",
      category: "GAMING",
    },
    {
      id: 10,
      image: "https://i.imgur.com/F8a8pB8.jpeg",
      category: "YOUTUBE",
    },
    {
      id: 11,
      image: "https://i.imgur.com/73W8Pv7.jpeg",
      category: "LIFESTYLE",
    },
    {
      id: 12,
      image: "https://i.imgur.com/yxaVK2w.jpeg",
      category: "BUSINESS",
    },
    {
      id: 13,
      image: "https://i.imgur.com/mQvMTVV.jpeg",
      category: "YOUTUBE",
    },
  ];

  const filtered = category === "ALL" ? thumbnails : thumbnails.filter((thumb) => thumb.category === category);
  const row1 = filtered.slice(0, 7); // upper row 7 items
  const row2 = filtered.slice(7); // lower row 6 items

  const loopRow1 = async () => {
    await controls1.start({ x: ["-50%", "0%"], transition: { duration: 30, ease: "linear", repeat: Infinity } });
  };
  const loopRow2 = async () => {
    await controls2.start({ x: ["0%", "-50%"], transition: { duration: 30, ease: "linear", repeat: Infinity } });
  };

  useEffect(() => { loopRow1(); loopRow2(); /* start both */ }, []);

  const toggleRow1 = async () => {
    if (pausedRow1) {
      setPausedRow1(false);
      loopRow1();
    } else {
      setPausedRow1(true);
      controls1.stop();
    }
  };
  const toggleRow2 = async () => {
    if (pausedRow2) {
      setPausedRow2(false);
      loopRow2();
    } else {
      setPausedRow2(true);
      controls2.stop();
    }
  };

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // try swapping .jpeg -> .jpg once as a fallback
    if (!img.dataset.retry && img.src.includes('.jpeg')) {
      img.dataset.retry = '1';
      img.src = img.src.replace('.jpeg', '.jpg');
    }
  };

  const renderItem = (item: { id: number; image: string }, key: string) => (
    <div
      key={key}
      className="relative group cursor-pointer flex-shrink-0 w-[220px] h-[130px] sm:w-[280px] sm:h-[165px] md:w-[320px] md:h-[190px] lg:w-[360px] lg:h-[220px]"
    >
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={item.image}
          alt={`Thumbnail ${item.id}`}
          loading={item.id === 1 ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          draggable={false}
          onError={handleImgError}
          className="block w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Elegant shine effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        </div>

        {/* Subtle white neon edge glow on hover */}
        <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-white/40 group-hover:shadow-[0_0_26px_rgba(255,255,255,0.2)] transition-all duration-300"></div>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-[#0b1220] py-12 overflow-hidden">
      {/* Row 1 - Left to Right */}
      <div className="relative mb-12 overflow-hidden">
        <motion.div
          className="flex gap-8 will-change-transform"
          animate={controls1}
          onMouseEnter={() => { setPausedRow1(true); controls1.stop(); }}
          onMouseLeave={() => { setPausedRow1(false); loopRow1(); }}
          onClick={toggleRow1}
        >
          {[...row1, ...row1].map((thumb, idx) => renderItem(thumb, `r1-${thumb.id}-${idx}`))}
        </motion.div>
      </div>

      {/* Row 2 - Right to Left */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-8 will-change-transform"
          animate={controls2}
          onMouseEnter={() => { setPausedRow2(true); controls2.stop(); }}
          onMouseLeave={() => { setPausedRow2(false); loopRow2(); }}
          onClick={toggleRow2}
        >
          {[...row2, ...row2].map((thumb, idx) => renderItem(thumb, `r2-${thumb.id}-${idx}`))}
        </motion.div>
      </div>
    </div>
  );
}