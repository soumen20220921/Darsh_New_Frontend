
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Clock3,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

/* =========================================================
   DARSH NEW YEAR 2027 CONFIGURATION
========================================================= */

const festivalBannerData = {
  // active: true,

  // festival: "New Year 2027",

  // image: "/IMG/2027.png",

  // route: "/new-year-sale",

  // saleEndsAt: "2027-01-07T23:59:59+05:30",

  // festivalDate: "January 1, 2027",

  // offerText: "NEW YEAR SPECIAL",

  // buttonText: "Explore Collection",
};

/* =========================================================
   COUNTDOWN HELPER
========================================================= */

const getCountdown = (targetDate) => {
  const target = new Date(targetDate).getTime();
  const difference = target - Date.now();

  if (!Number.isFinite(target) || difference <= 0) {
    return {
      expired: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const total = Math.floor(difference / 1000);

  return {
    expired: false,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};

/* =========================================================
   COUNTDOWN BOX
========================================================= */

const CountdownBox = ({ value, label }) => (
  <div className="
    flex min-w-[35px] flex-col items-center
    justify-center rounded-md border
    border-[#d9b76b]/35 bg-[#351314]
    px-2 py-1 sm:min-w-[45px] sm:py-1.5
  ">
    <span className="
      font-serif text-sm font-bold leading-none
      text-[#f6dfaa] sm:text-lg tabular-nums
    ">
      {String(value).padStart(2, "0")}
    </span>

    <span className="
      mt-1 text-[6px] uppercase tracking-wider
      text-[#e7cfa6] sm:text-[7px]
    ">
      {label}
    </span>
  </div>
);

/* =========================================================
   FESTIVE BANNER
========================================================= */

const FestiveBanner = ({
  data = festivalBannerData,
}) => {

  const [countdown, setCountdown] = useState(() =>
    getCountdown(data?.saleEndsAt)
  );

  /* -------------------------------------------------------
     LIVE COUNTDOWN
  ------------------------------------------------------- */

  useEffect(() => {
    if (!data?.saleEndsAt) return;

    const update = () => {
      setCountdown(getCountdown(data.saleEndsAt));
    };

    update();

    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, [data?.saleEndsAt]);

  /* -------------------------------------------------------
     SAFETY CHECK
  ------------------------------------------------------- */

  if (
    !data ||
    data.active === false ||
    !data.image ||
    !data.route
  ) {
    return null;
  }

  /* -------------------------------------------------------
     NAVIGATION
  ------------------------------------------------------- */

  const handleNavigation = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="
      relative w-full overflow-hidden
      bg-[#f8f5ed]
      px-2 py-3
      sm:px-4 sm:py-5
      lg:px-6 lg:py-7
    ">

      <div className="
        mx-auto w-full max-w-[1450px]
      ">

        {/* =================================================
            MAIN BANNER CARD
        ================================================= */}

        <Link
          to={data.route}
          onClick={handleNavigation}
          aria-label="Explore Darsh New Year 2027 collection"
          className="
            group relative block overflow-hidden
            rounded-xl border border-[#c5a45d]/45
            bg-[#351314]
            shadow-[0_8px_30px_rgba(53,19,20,0.12)]
            sm:rounded-2xl
            sm:shadow-[0_16px_45px_rgba(53,19,20,0.16)]
          "
        >

          {/* TOP DECORATIVE LINE */}

          <div className="
            absolute left-0 right-0 top-0 z-20
            h-[2px]
            bg-gradient-to-r
            from-transparent via-[#e8c779]
            to-transparent
          " />

          {/* =================================================
              BANNER IMAGE
          ================================================= */}

          <div className="
            relative w-full overflow-hidden
            bg-[#351314]
          ">

            <motion.img
              src={data.image}
              alt="DARSH New Year 2027 Special - Blue Saree Collection"
              loading="lazy"
              initial={{ scale: 1.01 }}
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.8 }}
              className="
                block h-auto w-full
                object-contain
                transition-transform
                duration-700
              "
              onError={(event) => {
                event.currentTarget.style.opacity = "0";
              }}
            />

            {/* SUBTLE IMAGE SHIMMER */}

            <motion.div
              initial={{ x: "-120%" }}
              animate={{ x: "120%" }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatDelay: 4,
                ease: "easeInOut",
              }}
              className="
                pointer-events-none absolute
                inset-y-0 z-10 w-[15%]
                skew-x-[-20deg]
                bg-gradient-to-r
                from-transparent via-white/10
                to-transparent
              "
            />

            {/* GOLD IMAGE BORDER */}

            <div className="
              pointer-events-none absolute inset-1
              rounded-lg border border-[#e8c779]/20
              sm:inset-2 sm:rounded-xl
            " />

          </div>

          {/* =================================================
              BOTTOM INFORMATION BAR
          ================================================= */}

          <div className="
            relative z-20
            flex flex-wrap items-center
            justify-between gap-2
            border-t border-[#e8c779]/25
            bg-[#351314]
            px-3 py-2.5
            sm:px-5 sm:py-3
            lg:px-7 lg:py-3.5
          ">

            {/* LEFT INFORMATION */}

            <div className="
              flex items-center gap-2
              sm:gap-3
            ">

              <div className="
                flex h-7 w-7 items-center
                justify-center rounded-full
                border border-[#d9b76b]/35
                bg-[#e8c779]/10
                sm:h-9 sm:w-9
              ">
                <Sparkles
                  size={13}
                  className="text-[#e8c779] sm:w-4"
                />
              </div>

              <div>

                <p className="
                  text-[8px] font-bold
                  uppercase tracking-[0.16em]
                  text-[#e8c779]
                  sm:text-[10px]
                ">
                  {data.offerText || "NEW YEAR SPECIAL"}
                </p>

                <p className="
                  mt-0.5 text-[7px]
                  text-[#e8d8bf]
                  sm:text-[9px]
                ">
                  Celebrate in timeless elegance
                </p>

              </div>

            </div>

            {/* CENTER COUNTDOWN - DESKTOP */}

            <div className="
              hidden items-center gap-2
              lg:flex
            ">

              <Clock3
                size={14}
                className="text-[#e8c779]"
              />

              <span className="
                text-[9px] font-semibold
                uppercase tracking-wider
                text-[#e8d8bf]
              ">
                {countdown.expired
                  ? "Celebration Ended"
                  : "Sale Ends In"}
              </span>

              {!countdown.expired && (
                <div className="ml-1 flex items-center gap-1">

                  <CountdownBox
                    value={countdown.days}
                    label="Days"
                  />

                  <CountdownBox
                    value={countdown.hours}
                    label="Hours"
                  />

                  <CountdownBox
                    value={countdown.minutes}
                    label="Min"
                  />

                  <CountdownBox
                    value={countdown.seconds}
                    label="Sec"
                  />

                </div>
              )}

            </div>

            {/* RIGHT CTA */}

            <div className="
              flex items-center gap-2
              rounded-full
              bg-gradient-to-r
              from-[#f2d996] to-[#c9a451]
              px-3 py-2
              text-[8px] font-bold
              uppercase tracking-wider
              text-[#351314]
              transition-all duration-300
              group-hover:shadow-[0_0_18px_rgba(232,199,121,0.3)]
              sm:px-5 sm:py-2.5
              sm:text-[9px]
            ">

              {data.buttonText || "Explore Collection"}

              <ArrowRight
                size={12}
                className="
                  transition-transform
                  group-hover:translate-x-1
                "
              />

            </div>

          </div>

        </Link>

        {/* =================================================
            MOBILE COUNTDOWN
        ================================================= */}

        <div className="
          mt-2 flex items-center
          justify-center gap-2
          rounded-lg border border-[#d7c49b]/40
          bg-white px-2 py-2
          lg:hidden
        ">

          <Clock3
            size={11}
            className="shrink-0 text-[#8b6427]"
          />

          <span className="
            text-[8px] font-semibold
            uppercase tracking-wider
            text-[#67452c]
          ">
            {countdown.expired
              ? "Celebration Ended"
              : "Sale Ends"}
          </span>

          {!countdown.expired && (
            <div className="flex items-center gap-1">

              <CountdownBox
                value={countdown.days}
                label="D"
              />

              <CountdownBox
                value={countdown.hours}
                label="H"
              />

              <CountdownBox
                value={countdown.minutes}
                label="M"
              />

              <CountdownBox
                value={countdown.seconds}
                label="S"
              />

            </div>
          )}

        </div>

      </div>

    </section>
  );
};

export default FestiveBanner;
