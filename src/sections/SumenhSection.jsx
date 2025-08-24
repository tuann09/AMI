import React, { useEffect, useRef } from "react";
import TitleHeader from "../components/TitleHeader";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card } from "../components/Card";
import { sumenhCard } from "../constants";

gsap.registerPlugin(ScrollTrigger);

export const SumenhSection = () => {
    const numberRef = useRef(null);
    const imageContainerRef = useRef(null);
    const activeIndexRef = useRef(0); // Fix React warning

    useEffect(() => {
        const items = gsap.utils.toArray(".mid-item");

        ScrollTrigger.create({
            trigger: ".su-menh-section",
            start: "top top",
            end: "bottom bottom",
            onUpdate: () => {
                const screenCenter = window.innerHeight / 2;
                let closestIndex = 0;
                let minDist = Infinity;

                items.forEach((item, i) => {
                    const rect = item.getBoundingClientRect();
                    const itemCenter = rect.top + rect.height / 2;
                    const dist = Math.abs(screenCenter - itemCenter);

                    if (dist < minDist) {
                        minDist = dist;
                        closestIndex = i;
                    }

                    const opacity = gsap.utils.clamp(0.2, 1, 1 - dist / 250);
                    gsap.set(item, { opacity });
                });

                // chỉ update khi index khác
                if (closestIndex !== activeIndexRef.current) {
                    activeIndexRef.current = closestIndex;
                    updateNumber(closestIndex + 1);
                    updateImage(closestIndex);
                }
            },
        });

        function updateNumber(n) {
            gsap.to(numberRef.current, {
                textContent: n.toString().padStart(2, "0"),
                duration: 0.3,
                ease: "power2.out",
                snap: { textContent: 1 },
            });
        }

        function updateImage(index) {
            const container = imageContainerRef.current;
            const imgs = container.querySelectorAll(".desktopImg");

            imgs.forEach((img, i) => {
                if (i === index) {
                    gsap.to(img, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.6,
                        ease: "power3.out",
                    });
                } else {
                    gsap.to(img, {
                        opacity: 0,
                        scale: 0.95,
                        duration: 0.6,
                        ease: "power3.inOut",
                    });
                }
            });
        }

        // Setup initial state cho images
        const allImgs = gsap.utils.toArray(".desktopImg");
        gsap.set(allImgs, {
            opacity: 0,
            scale: 0.95,
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
        });

        // init lần đầu
        updateImage(0);
    }, []);
    return (
        <section className="su-menh-section">
            <svg
                className="sumenh-decor z-0"
                xmlns="http://www.w3.org/2000/svg"
                width="1599"
                height="713"
                viewBox="0 0 1599 713"
                fill="none"
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M795.5 341.676C1281.79 341.676 1676 265.34 1676 171.176C1676 77.0112 1281.79 0.675781 795.5 0.675781C309.213 0.675781 -85 77.0112 -85 171.176C-85 265.34 309.213 341.676 795.5 341.676ZM1598 496.676H-2V712.676H1598V496.676Z"
                    fill="url(#paint0_linear_11728_50788)"
                ></path>
                <defs>
                    <linearGradient
                        id="paint0_linear_11728_50788"
                        x1="771.676"
                        y1="0.675781"
                        x2="771.676"
                        y2="676.868"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#373981" stopOpacity="0.1"></stop>
                        <stop
                            offset="0.25"
                            stopColor="#FFE1E5"
                            stopOpacity="0"
                        ></stop>
                    </linearGradient>
                </defs>
            </svg>
            <TitleHeader
                sub="Sứ mệnh"
                strong1="Mang lại cuộc sống tốt đẹp hơn "
                strong2="cho những người đồng hành "
                className="section-title"
            />
            <div className="sumenh-sticky">
                <div className="pin-spacer">
                    <div className="left-col pt-40">
                        <p>
                            <span
                                ref={numberRef}
                                className="active-item-index-text text-amber-300"
                            >
                                01
                            </span>

                            <span className="total-item-text text-amber-300">
                                /04
                            </span>
                        </p>
                    </div>
                </div>
                <div className="mid-col">
                    <Card />
                </div>
                <div className="pin-spacer">
                    <div className="right-col">
                        <div
                            className="image-container"
                            ref={imageContainerRef}
                        >
                            {" "}
                            {sumenhCard.map((card, index) => (
                                <img
                                    key={index}
                                    src={card.imgBg}
                                    alt=""
                                    className="desktopImg"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
