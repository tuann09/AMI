import React, { useEffect, useRef } from "react";
import TitleHeader from "../components/TitleHeader";
import gsap from "gsap";

export const TamnhinSection = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(
            sectionRef.current.querySelector(".section-title"),
            { y: 80, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%", // bắt đầu khi section vào 80% viewport
                    toggleActions: "play none none reverse",
                },
            }
        );
    }, []);
    return (
        <section ref={sectionRef} className="tam-nhin-section">
            <img
                src="/images/section-tam-nhin-bg.png"
                alt=""
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[62.5rem] object-cover z-0"
            />
            <TitleHeader
                sub="Tầm nhìn"
                title="Ami&M xây dựng "
                strong1="hệ sinh thái đa ngành "
                strong2="phát triển nhanh và bền vững"
                title2=" trên hành trình kiến tạo sự thịnh vượng đích thực"
                className="section-title"
                strongTag="span"
            />
            ;
        </section>
    );
};
