import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideItem {
  id: string;
  title: string;
  renderSlide: () => React.ReactNode;
}

export const GraphicsDesignSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const slides: SlideItem[] = [
    // Slide 1: Burger Social Ad (Exact downloaded image from the Facebook post)
    {
      id: 'graphic-1',
      title: 'Something Bold & Tasty - Burger Ad',
      renderSlide: () => (
        <img
          src="/graphic1.jpg"
          alt="Something Bold & Tasty Burger Ad"
          className="w-full h-full object-contain select-none"
          draggable={false}
        />
      ),
    },

    // Slide 2: HR Royal Wardrobe (শৌখিন ফার্নিচার - এইচআর রয়েল আলমারি)
    {
      id: 'graphic-2',
      title: 'HR Royal Wardrobe',
      renderSlide: () => (
        <svg
          viewBox="0 0 1200 900"
          className="w-full h-full object-contain select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g2-bg-fade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F6F2E9" stopOpacity="1" />
              <stop offset="46%" stopColor="#F6F2E9" stopOpacity="0.97" />
              <stop offset="62%" stopColor="#F6F2E9" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="g2-red" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E0000" />
              <stop offset="100%" stopColor="#E10600" />
            </linearGradient>
            <linearGradient id="g2-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFB65B" />
              <stop offset="50%" stopColor="#F8E192" />
              <stop offset="100%" stopColor="#C59334" />
            </linearGradient>
          </defs>

          {/* Base Photorealistic Wardrobe Scene */}
          <image
            href="/base_wardrobe.jpg"
            x="0"
            y="0"
            width="1200"
            height="900"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Left Studio Wall Gradient Overlay for Clean Bengali Typography */}
          <rect x="0" y="0" width="1200" height="900" fill="url(#g2-bg-fade)" />

          {/* Top Left Brand Logo: শৌখিন ফার্নিচার */}
          <g transform="translate(68, 56)">
            <rect
              x="0"
              y="0"
              width="36"
              height="48"
              rx="2"
              fill="none"
              stroke="#2C1610"
              strokeWidth="3.5"
            />
            <line x1="18" y1="0" x2="18" y2="34" stroke="#2C1610" strokeWidth="2.5" />
            <line x1="0" y1="34" x2="36" y2="34" stroke="#2C1610" strokeWidth="2.5" />
            <circle cx="13" cy="18" r="2" fill="#2C1610" />
            <circle cx="23" cy="18" r="2" fill="#2C1610" />
            <text
              x="46"
              y="22"
              fill="#2C1610"
              fontFamily="'Hind Siliguri', sans-serif"
              fontWeight="700"
              fontSize="24"
            >
              শৌখিন
            </text>
            <text
              x="46"
              y="45"
              fill="#2C1610"
              fontFamily="'Hind Siliguri', sans-serif"
              fontWeight="700"
              fontSize="22"
            >
              ফার্নিচার
            </text>
          </g>

          {/* Main Bengali Headline: এইচআর রয়েল আলমারি */}
          <text
            x="68"
            y="240"
            fill="#2B140E"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="700"
            fontSize="92"
          >
            এইচআর রয়েল
          </text>
          <text
            x="68"
            y="345"
            fill="#2B140E"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="700"
            fontSize="96"
          >
            আলমারি
          </text>

          {/* Dark Brown Subheadline Ribbon */}
          <rect x="68" y="378" width="510" height="48" rx="4" fill="#351911" />
          <text
            x="84"
            y="411"
            fill="#FFFFFF"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="600"
            fontSize="27"
          >
            আভিজাত্য ও আধুনিকতার এক অপূর্ব সমন্বয়
          </text>

          {/* 4 Bullet Points */}
          <g
            transform="translate(74, 480)"
            fill="#25130D"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="600"
            fontSize="29"
          >
            <circle cx="8" cy="-10" r="6" fill="#25130D" />
            <text x="28" y="0">বিশাল স্টোরেজ ও আধুনিক ডিজাইন</text>

            <circle cx="8" cy="40" r="6" fill="#25130D" />
            <text x="28" y="50">প্রিমিয়াম কোয়ালিটি ও দীর্ঘস্থায়ী গঠন</text>

            <circle cx="8" cy="90" r="6" fill="#25130D" />
            <text x="28" y="100">চমৎকার মেটাল হ্যান্ডেল ও ডাবল মিরর</text>

            <circle cx="8" cy="140" r="6" fill="#25130D" />
            <text x="28" y="150">একাধিক ড্রয়ার ও প্রয়োজনীয় পার্টেশন</text>
          </g>

          {/* Bottom-Left Price Pill: বিশেষ মূল্য: ৪৫,৫০০ টাকা */}
          <g transform="translate(68, 700)">
            <rect
              x="0"
              y="0"
              width="486"
              height="78"
              rx="18"
              fill="url(#g2-gold)"
              stroke="#B28228"
              strokeWidth="2"
            />
            <path
              d="M 18 0 L 205 0 L 205 78 L 18 78 A 18 18 0 0 1 0 60 L 0 18 A 18 18 0 0 1 18 0 Z"
              fill="url(#g2-red)"
            />
            <text
              x="24"
              y="50"
              fill="#FFFFFF"
              fontFamily="'Hind Siliguri', sans-serif"
              fontWeight="700"
              fontSize="36"
            >
              বিশেষ মূল্য:
            </text>
            <text
              x="225"
              y="52"
              fill="#2B140E"
              fontFamily="'Hind Siliguri', sans-serif"
              fontWeight="700"
              fontSize="42"
            >
              ৪৫,৫০০ টাকা
            </text>
          </g>
        </svg>
      ),
    },

    // Slide 3: HK-3800 Keyboard & Mouse Combo
    {
      id: 'graphic-3',
      title: 'HK-3800 Keyboard & Mouse Combo',
      renderSlide: () => (
        <svg
          viewBox="0 0 1080 1080"
          className="w-full h-full object-contain select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="g3-cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="#00E5FF" floodOpacity="0.85" />
            </filter>
            <linearGradient id="g3-top-vignette" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#030D17" stopOpacity="0.92" />
              <stop offset="26%" stopColor="#030D17" stopOpacity="0.2" />
              <stop offset="68%" stopColor="#030D17" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#020910" stopOpacity="0.96" />
            </linearGradient>
          </defs>

          <image
            href="/base_keyboard.jpg"
            x="0"
            y="0"
            width="1080"
            height="1080"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="1080" height="1080" fill="url(#g3-top-vignette)" />

          {/* Top Cyan Neon Title */}
          <text
            x="540"
            y="112"
            textAnchor="middle"
            fill="#E0FFFF"
            filter="url(#g3-cyan-glow)"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="74"
            letterSpacing="2"
          >
            HK-3800 KEYBOARD
          </text>
          <text
            x="540"
            y="192"
            textAnchor="middle"
            fill="#E0FFFF"
            filter="url(#g3-cyan-glow)"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="70"
            letterSpacing="2"
          >
            &amp; MOUSE COMBO
          </text>

          {/* Bottom-Right Feature List */}
          <g
            transform="translate(470, 745)"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="600"
            fontSize="26"
          >
            <circle cx="0" cy="-9" r="4.5" fill="#22D3EE" />
            <text x="18" y="0">2.4GHz High-Speed Wireless Connection</text>

            <circle cx="0" cy="33" r="4.5" fill="#22D3EE" />
            <text x="18" y="42">Ergonomic &amp; Comfortable Design</text>

            <circle cx="0" cy="75" r="4.5" fill="#22D3EE" />
            <text x="18" y="84">Long Battery Life &amp; Silent Clicks</text>

            <circle cx="0" cy="117" r="4.5" fill="#22D3EE" />
            <text x="18" y="126">Adjustable DPI Optical Mouse</text>
          </g>

          {/* Bottom Neon Price Box */}
          <g transform="translate(82, 915)">
            <rect
              x="0"
              y="0"
              width="916"
              height="104"
              rx="18"
              fill="#040D16"
              fillOpacity="0.92"
              stroke="#22D3EE"
              strokeWidth="3.5"
              filter="url(#g3-cyan-glow)"
            />
            <text
              x="85"
              y="68"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="48"
            >
              $29.99
            </text>
            <line x1="75" y1="52" x2="255" y2="52" stroke="#EF4444" strokeWidth="5" />

            <text
              x="315"
              y="70"
              fill="#22D3EE"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="58"
            >
              $19.99
            </text>
            <text
              x="530"
              y="68"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="700"
              fontSize="46"
            >
              or
            </text>
            <text
              x="605"
              y="70"
              fill="#22D3EE"
              fontFamily="'Hind Siliguri', 'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="60"
            >
              ৳1,499
            </text>
          </g>
        </svg>
      ),
    },

    // Slide 4: Vortex-Z Runner (ভোটেক্স-জেড রানার)
    {
      id: 'graphic-4',
      title: 'Vortex-Z Runner Athletic Shoe',
      renderSlide: () => (
        <svg
          viewBox="0 0 1080 1080"
          className="w-full h-full object-contain select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g4-left-fade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#070A05" stopOpacity="0.94" />
              <stop offset="52%" stopColor="#070A05" stopOpacity="0.65" />
              <stop offset="85%" stopColor="#070A05" stopOpacity="0" />
            </linearGradient>
          </defs>

          <image
            href="/base_shoe.jpg"
            x="0"
            y="0"
            width="1080"
            height="1080"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="1080" height="1080" fill="url(#g4-left-fade)" />

          {/* Top Left Offer Tag: বিশেষ অফার! */}
          <text
            x="68"
            y="105"
            fill="#9EF030"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="700"
            fontSize="44"
          >
            বিশেষ অফার!
          </text>

          {/* Main Bengali Headline: ভোটেক্স-জেড রানার */}
          <text
            x="68"
            y="215"
            fill="#FFFFFF"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="700"
            fontSize="94"
          >
            ভোটেক্স-জেড
          </text>
          <text
            x="68"
            y="322"
            fill="#FFFFFF"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="700"
            fontSize="96"
          >
            রানার
          </text>

          {/* 3 Bullet Points */}
          <g
            transform="translate(74, 405)"
            fill="#FFFFFF"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="600"
            fontSize="30"
          >
            <circle cx="8" cy="-10" r="7" fill="#8CEB2A" />
            <text x="28" y="0">অত্যন্ত হালকা ও আরামদায়ক</text>

            <circle cx="8" cy="42" r="7" fill="#8CEB2A" />
            <text x="28" y="52">সর্বোচ্চ গ্রিপ ও শক-শোষণকারী সোল</text>

            <circle cx="8" cy="94" r="7" fill="#8CEB2A" />
            <text x="28" y="104">ব্রিদেবল ও দীর্ঘস্থায়ী ডিজাইন</text>
          </g>

          {/* Offer Price & Previous Price */}
          <text
            x="68"
            y="595"
            fill="#9EF030"
            fontFamily="'Hind Siliguri', sans-serif"
            fontWeight="700"
            fontSize="38"
          >
            - অফার মূল্য: ৩,৪১৯ টাকা
          </text>
          <g transform="translate(68, 650)">
            <text
              x="0"
              y="0"
              fill="#FFFFFF"
              fontFamily="'Hind Siliguri', sans-serif"
              fontWeight="600"
              fontSize="33"
            >
              - পূর্ব মূল্য: ৪,৯৯৯ টাকা
            </text>
            <line x1="162" y1="-11" x2="315" y2="-11" stroke="#FFFFFF" strokeWidth="3" />
          </g>
        </svg>
      ),
    },

    // Slide 5: HR X-Book Pro Laptop
    {
      id: 'graphic-5',
      title: 'HR X-Book Pro Laptop',
      renderSlide: () => (
        <svg
          viewBox="0 0 1080 1080"
          className="w-full h-full object-contain select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g5-title-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#19F5FF" />
              <stop offset="55%" stopColor="#8CFBFF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <linearGradient id="g5-overlay" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#030D1E" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#04152D" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#030D1E" stopOpacity="0.25" />
            </linearGradient>
            <filter id="g5-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#00F0FF" floodOpacity="0.8" />
            </filter>
          </defs>

          <image
            href="/base_laptop.jpg"
            x="0"
            y="0"
            width="1080"
            height="1080"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="1080" height="1080" fill="url(#g5-overlay)" />

          {/* Main Headline */}
          <text
            x="540"
            y="148"
            textAnchor="middle"
            fill="url(#g5-title-grad)"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="102"
            letterSpacing="2"
          >
            HR X-BOOK PRO
          </text>
          <text
            x="540"
            y="206"
            textAnchor="middle"
            fill="#C7E6F2"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="600"
            fontSize="31"
            letterSpacing="5.5"
          >
            PERFECT BLEND OF SPEED &amp; ELEGANCE
          </text>

          {/* 5 Spec Bullets on the Left */}
          <g
            transform="translate(76, 360)"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="700"
            fontSize="32"
          >
            <circle cx="10" cy="-11" r="8" fill="#19F5FF" filter="url(#g5-glow)" />
            <text x="34" y="0">Powerful Core i5 Processor</text>

            <circle cx="10" cy="69" r="8" fill="#19F5FF" filter="url(#g5-glow)" />
            <text x="34" y="80">16 GB High-Speed RAM</text>

            <circle cx="10" cy="149" r="8" fill="#19F5FF" filter="url(#g5-glow)" />
            <text x="34" y="160">512 GB Ultrafast SSD</text>

            <circle cx="10" cy="229" r="8" fill="#19F5FF" filter="url(#g5-glow)" />
            <text x="34" y="240">15.6&quot; Full HD Display</text>

            <circle cx="10" cy="309" r="8" fill="#19F5FF" filter="url(#g5-glow)" />
            <text x="34" y="320">Genuine Windows 11</text>
          </g>

          {/* Bottom-Left Neon Cyan Pill: PRICE: ৳45,500 */}
          <g transform="translate(72, 835)">
            <rect
              x="0"
              y="0"
              width="420"
              height="94"
              rx="47"
              fill="#041929"
              stroke="#19F5FF"
              strokeWidth="4"
              filter="url(#g5-glow)"
            />
            <text
              x="210"
              y="62"
              textAnchor="middle"
              fill="#19F5FF"
              fontFamily="'Hind Siliguri', 'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="46"
            >
              PRICE: ৳45,500
            </text>
          </g>
        </svg>
      ),
    },

    // Slide 6: Ostad - 5 Software to Make Work-Life Easier
    {
      id: 'graphic-6',
      title: 'Ostad - 5 Software to Work-Life Easier',
      renderSlide: () => (
        <svg
          viewBox="0 0 1080 1080"
          className="w-full h-full object-contain select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="g6-bg" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#F5F5F5" />
              <stop offset="100%" stopColor="#DCDCDC" />
            </radialGradient>
            <filter id="g6-blur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="g6-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Clean Light Grey Paper Backdrop */}
          <rect x="0" y="0" width="1080" height="1080" fill="url(#g6-bg)" />

          {/* Blurred Floating Productivity App Icons Around Perimeter */}
          {/* Top-Left: Google Sheets Green Icon */}
          <g transform="translate(155, 195) rotate(-18)" filter="url(#g6-blur)">
            <rect x="0" y="0" width="90" height="115" rx="14" fill="#109D59" />
            <rect x="20" y="35" width="50" height="55" fill="#FFFFFF" opacity="0.85" />
          </g>

          {/* Top-Right: Google Calendar 31 Icon */}
          <g transform="translate(805, 165) rotate(16)" filter="url(#g6-blur)">
            <rect x="0" y="0" width="110" height="110" rx="22" fill="#FFFFFF" />
            <rect x="12" y="12" width="86" height="86" rx="14" fill="#4285F4" />
            <rect x="24" y="28" width="62" height="56" rx="6" fill="#FFFFFF" />
            <text x="55" y="68" textAnchor="middle" fill="#1E40AF" fontWeight="800" fontSize="32">
              31
            </text>
          </g>

          {/* Bottom-Left: Zoom Blue Camera Icon */}
          <g transform="translate(120, 770) rotate(-15)" filter="url(#g6-blur)">
            <circle cx="58" cy="58" r="58" fill="#2D8CFF" />
            <rect x="26" y="38" width="46" height="38" rx="8" fill="#FFFFFF" />
            <polygon points="74,48 94,36 94,78 74,66" fill="#FFFFFF" />
          </g>

          {/* Bottom-Center: Slack Colorful Icon */}
          <g transform="translate(465, 875) rotate(12)" filter="url(#g6-blur)">
            <rect x="0" y="0" width="96" height="96" rx="22" fill="#FFFFFF" />
            <rect x="22" y="20" width="16" height="38" rx="8" fill="#36C5F0" />
            <rect x="48" y="20" width="32" height="16" rx="8" fill="#2EB67D" />
            <rect x="54" y="42" width="16" height="38" rx="8" fill="#E01E5A" />
            <rect x="20" y="60" width="32" height="16" rx="8" fill="#ECB22E" />
          </g>

          {/* Bottom-Right: Excel Green Icon */}
          <g transform="translate(835, 675) rotate(22)" filter="url(#g6-blur)">
            <rect x="0" y="0" width="115" height="115" rx="20" fill="#107C41" />
            <text x="57" y="78" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="58">
              X
            </text>
          </g>

          {/* Top Center: Ostad Logo + presents */}
          <g transform="translate(430, 82)">
            <circle cx="32" cy="32" r="26" fill="#111111" />
            <circle cx="32" cy="22" r="7" fill="#FACC15" />
            <path d="M 16 34 Q 32 48 48 34" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
            <text
              x="72"
              y="44"
              fill="#111111"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="46"
            >
              Ostad
            </text>
            <text
              x="110"
              y="76"
              textAnchor="middle"
              fill="#333333"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="500"
              fontSize="26"
              letterSpacing="2"
            >
              presents
            </text>
          </g>

          {/* Center 3D Typography Stack */}
          {/* Big tilted "5" */}
          <g transform="translate(510, 345) rotate(-10)">
            <text
              x="8"
              y="8"
              textAnchor="middle"
              fill="#FACC15"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="185"
            >
              5
            </text>
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fill="#18181B"
              stroke="#FACC15"
              strokeWidth="4"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="185"
            >
              5
            </text>
          </g>

          {/* Yellow Ribbon 1: "software to" */}
          <g transform="translate(540, 440) rotate(-6)" filter="url(#g6-shadow)">
            <rect x="-250" y="-56" width="500" height="104" rx="8" fill="#FBC014" />
            <text
              x="0"
              y="18"
              textAnchor="middle"
              fill="#3B0A57"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="600"
              fontSize="74"
            >
              software to
            </text>
            {/* Paper Airplane Icon on Left */}
            <polygon points="-320,-15 -220,-55 -255,20 -275,-5" fill="#F59E0B" />
            <polygon points="-320,-15 -275,-5 -265,25" fill="#D97706" />
          </g>

          {/* Yellow Ribbon 2: "Work-life" */}
          <g transform="translate(545, 575) rotate(-4)" filter="url(#g6-shadow)">
            <rect x="-320" y="-75" width="640" height="138" rx="10" fill="#FBC014" />
            <text
              x="0"
              y="28"
              textAnchor="middle"
              fill="#3B0A57"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="118"
            >
              Work-life
            </text>
          </g>

          {/* Bottom Word: "easier" */}
          <text
            x="555"
            y="748"
            textAnchor="middle"
            fill="#32064A"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="138"
          >
            easier
          </text>

          {/* Bottom-Right Ribbon: "swipe left" */}
          <g transform="translate(830, 935)">
            <polygon points="0,0 250,0 250,56 0,56 22,28" fill="#FDE047" />
            <text
              x="135"
              y="37"
              textAnchor="middle"
              fill="#111111"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="600"
              fontSize="28"
            >
              swipe left
            </text>
          </g>
        </svg>
      ),
    },

    // Slide 7: Arkive - Your Skin Your Glow
    {
      id: 'graphic-7',
      title: 'Arkive - Your Skin Your Glow',
      renderSlide: () => (
        <svg
          viewBox="0 0 900 1200"
          className="w-full h-full object-contain select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g7-top-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6B4E96" stopOpacity="0.9" />
              <stop offset="32%" stopColor="#6B4E96" stopOpacity="0.15" />
              <stop offset="75%" stopColor="#583A82" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#4A2E74" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          <image
            href="/base_skincare.jpg"
            x="0"
            y="0"
            width="900"
            height="1200"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="900" height="1200" fill="url(#g7-top-grad)" />

          {/* Top Header */}
          <text
            x="450"
            y="88"
            textAnchor="middle"
            fill="#F3E8FF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="600"
            fontSize="28"
            letterSpacing="6"
          >
            PREMIUM SKINCARE
          </text>

          <text
            x="450"
            y="175"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="92"
            letterSpacing="2"
          >
            YOUR SKIN
          </text>
          <text
            x="450"
            y="265"
            textAnchor="middle"
            fill="#E9D5FF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="92"
            letterSpacing="2"
          >
            YOUR GLOW
          </text>

          <text
            x="450"
            y="322"
            textAnchor="middle"
            fill="#F5E9FF"
            fontFamily="'Great Vibes', cursive"
            fontSize="48"
          >
            Complete Daily Skincare Essentials
          </text>

          {/* Right Side 3 Bullet Points */}
          <g
            transform="translate(650, 560)"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="600"
            fontSize="24"
          >
            <circle cx="0" cy="-8" r="5" fill="#FFFFFF" />
            <text x="16" y="0">Deep Hydration</text>

            <circle cx="0" cy="36" r="5" fill="#FFFFFF" />
            <text x="16" y="44">Skin Nourishment</text>

            <circle cx="0" cy="80" r="5" fill="#FFFFFF" />
            <text x="16" y="88">Daily Care</text>
          </g>

          {/* Podium Combo Price Pill */}
          <g transform="translate(225, 895)">
            <rect x="115" y="-26" width="220" height="36" rx="12" fill="#E9D5FF" />
            <text
              x="225"
              y="-1"
              textAnchor="middle"
              fill="#583585"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="700"
              fontSize="22"
            >
              3 in 1 combo at
            </text>

            <rect
              x="0"
              y="8"
              width="450"
              height="92"
              rx="46"
              fill="#DEC9F6"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <text
              x="105"
              y="68"
              textAnchor="middle"
              fill="#6B469B"
              fontFamily="'Hind Siliguri', sans-serif"
              fontWeight="700"
              fontSize="38"
            >
              ৳1399
            </text>
            <line x1="55" y1="55" x2="155" y2="55" stroke="#583585" strokeWidth="3.5" />

            <text
              x="295"
              y="72"
              textAnchor="middle"
              fill="#4C2882"
              fontFamily="'Hind Siliguri', 'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="48"
            >
              ৳999 ONLY
            </text>

            <rect x="85" y="92" width="280" height="30" rx="10" fill="#E9D5FF" />
            <text
              x="225"
              y="113"
              textAnchor="middle"
              fill="#583585"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="16"
              letterSpacing="1.5"
            >
              STOCK CLEARENCE OFFER
            </text>
          </g>

          {/* Bottom Button: ORDER NOW -> */}
          <g transform="translate(305, 1085)">
            <rect
              x="0"
              y="0"
              width="290"
              height="62"
              rx="31"
              fill="#D8B4FE"
              fillOpacity="0.45"
              stroke="#F3E8FF"
              strokeWidth="2"
            />
            <text
              x="145"
              y="40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="700"
              fontSize="26"
              letterSpacing="2"
            >
              ORDER NOW &#8594;
            </text>
          </g>
        </svg>
      ),
    },

    // Slide 8: Next-Gen Wireless Lavalier Mic Kit
    {
      id: 'graphic-8',
      title: 'Next-Gen Wireless Lavalier Mic Kit',
      renderSlide: () => (
        <svg
          viewBox="0 0 1080 1080"
          className="w-full h-full object-contain select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g8-vignette" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#020B26" stopOpacity="0.92" />
              <stop offset="30%" stopColor="#020B26" stopOpacity="0.3" />
              <stop offset="75%" stopColor="#020B26" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#01071A" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          <image
            href="/base_mic.jpg"
            x="0"
            y="0"
            width="1080"
            height="1080"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="1080" height="1080" fill="url(#g8-vignette)" />

          {/* Top 3-Line Title */}
          <text
            x="540"
            y="108"
            textAnchor="middle"
            fill="#00E5FF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="68"
            letterSpacing="2"
          >
            NEXT- GEN EIRLESS
          </text>
          <text
            x="540"
            y="182"
            textAnchor="middle"
            fill="#F5F3DC"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="68"
            letterSpacing="2"
          >
            LAVALIER MIC KIT
          </text>
          <text
            x="540"
            y="245"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="48"
            letterSpacing="1.5"
          >
            EXPLORE THE FEATURES
          </text>

          {/* 5 Feature Bracket Callouts */}
          {/* Top-Left: ( DUEL WIRLESS TRANSMITTER ) */}
          <g transform="translate(65, 345)">
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="0" y="42">(</text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="115" y="18" textAnchor="middle">
              DUEL WIRLESS
            </text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="115" y="46" textAnchor="middle">
              TRANSMITTER
            </text>
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="206" y="42">)</text>
          </g>

          {/* Top-Right: ( EXTRA SPONG COVER ) */}
          <g transform="translate(765, 315)">
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="0" y="42">(</text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="108" y="18" textAnchor="middle">
              EXTRA SPONG
            </text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="108" y="46" textAnchor="middle">
              COVER
            </text>
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="195" y="42">)</text>
          </g>

          {/* Mid-Right: ( PLUG & PLAY RECEIVER ) */}
          <g transform="translate(780, 620)">
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="0" y="42">(</text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="108" y="18" textAnchor="middle">
              PLUG &amp; PLAY
            </text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="108" y="46" textAnchor="middle">
              RECEIVER
            </text>
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="195" y="42">)</text>
          </g>

          {/* Bottom-Right: ( UNIVERSAL COMPATIBILITY ) */}
          <g transform="translate(755, 880)">
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="0" y="42">(</text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="118" y="18" textAnchor="middle">
              UNIVERSAL
            </text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="118" y="46" textAnchor="middle">
              COMPATIBILITY
            </text>
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="215" y="42">)</text>
          </g>

          {/* Bottom-Center: ( WIND & NOISE REDUCTION ) */}
          <g transform="translate(380, 915)">
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="0" y="42">(</text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="115" y="18" textAnchor="middle">
              WIND &amp; NOISE
            </text>
            <text fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="22" x="115" y="46" textAnchor="middle">
              REDUCTION
            </text>
            <text fill="#00E5FF" fontWeight="800" fontSize="64" x="206" y="42">)</text>
          </g>

          {/* Left Price Stack */}
          <g transform="translate(75, 675)">
            <text
              x="70"
              y="0"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="36"
            >
              PRICE
            </text>
            <line x1="15" y1="10" x2="125" y2="10" stroke="#00E5FF" strokeWidth="3" />

            {/* Old Price 6599 with Red Cross */}
            <rect
              x="12"
              y="26"
              width="116"
              height="48"
              rx="10"
              fill="#051338"
              stroke="#00E5FF"
              strokeWidth="2.5"
            />
            <text
              x="70"
              y="60"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="32"
            >
              6599
            </text>
            <line x1="25" y1="34" x2="115" y2="66" stroke="#EF4444" strokeWidth="4" />
            <line x1="115" y1="34" x2="25" y2="66" stroke="#EF4444" strokeWidth="4" />

            {/* Offer Price: 4200 ONLY */}
            <rect
              x="-10"
              y="88"
              width="160"
              height="96"
              rx="14"
              fill="#051338"
              stroke="#00E5FF"
              strokeWidth="3.5"
            />
            <text
              x="70"
              y="132"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="40"
            >
              4200
            </text>
            <text
              x="70"
              y="170"
              textAnchor="middle"
              fill="#00E5FF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="34"
            >
              ONLY
            </text>

            <text
              x="70"
              y="214"
              textAnchor="middle"
              fill="#D946EF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="24"
            >
              LIMITED STOCK
            </text>
          </g>
        </svg>
      ),
    },
  ];

  const totalSlides = slides.length;

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  const nextIndex = (currentIndex + 1) % totalSlides;

  return (
    <section
      id="graphics"
      className="py-16 md:py-24 border-t border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title: GRAPHICS */}
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            GRAPHICS
          </h2>
          <div className="w-16 h-1 bg-amber-400 mx-auto mt-3 rounded-full" />
        </div>

        {/* Slides Container */}
        <div
          className="relative max-w-5xl mx-auto flex items-center justify-center gap-4 select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX;
            if (diff > 40) handlePrev();
            else if (diff < -40) handleNext();
            setTouchStartX(null);
          }}
        >
          {/* Left Preview Slide (Desktop) */}
          <div
            onClick={handlePrev}
            className="hidden lg:flex w-48 xl:w-56 aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[#0d0f17] opacity-40 hover:opacity-75 transition-all duration-300 scale-90 cursor-pointer shrink-0 items-center justify-center p-2"
          >
            {slides[prevIndex].renderSlide()}
          </div>

          {/* Active Center Slide */}
          <div className="relative w-full max-w-2xl aspect-square rounded-3xl overflow-hidden border-2 border-amber-400/40 bg-[#0b0d14] shadow-2xl flex items-center justify-center p-2 sm:p-4">
            <div key={slides[currentIndex].id} className="w-full h-full flex items-center justify-center">
              {slides[currentIndex].renderSlide()}
            </div>

            {/* Previous Slide Button */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/75 hover:bg-amber-400 text-amber-300 hover:text-black border border-amber-400/40 flex items-center justify-center transition-all cursor-pointer shadow-lg"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Slide Button */}
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/75 hover:bg-amber-400 text-amber-300 hover:text-black border border-amber-400/40 flex items-center justify-center transition-all cursor-pointer shadow-lg"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Right Preview Slide (Desktop) */}
          <div
            onClick={handleNext}
            className="hidden lg:flex w-48 xl:w-56 aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[#0d0f17] opacity-40 hover:opacity-75 transition-all duration-300 scale-90 cursor-pointer shrink-0 items-center justify-center p-2"
          >
            {slides[nextIndex].renderSlide()}
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex
                  ? 'w-8 bg-amber-400'
                  : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
