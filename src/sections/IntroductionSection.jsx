import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../components/Button";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export const IntroductionSection = () => {
    const sectionRef = useRef(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
            gsap.fromTo(
                sectionRef.current,
                { y: 6 },
                {
                    y: -100,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "top 70%",
                        scrub: true,
                    },
                }
            );
            gsap.fromTo(
                ".hand-cover",
                { x: 10, opacity: 0, scale: 1.1 },
                {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                }
            );

            gsap.from(".introduction__title", {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 0.3,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
            });

            gsap.from(".introduction__desc p", {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 0.5,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
            });
            gsap.to(".introduction-decor-1", {
                y: 120,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });

            gsap.to(".introduction-decor-2", {
                y: 100,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });

            gsap.to(".introduction-decor-3", {
                y: 120,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });
        });
    }, []);
    return (
        <>
            <section
                id="introduction"
                ref={sectionRef}
                className="introduction relative z-31"
            >
                <img
                    src="/images/section-khoi-nguon-tu-tinh-bang-huu-bg-scaled.webp"
                    alt="background"
                    className=" absolute top-0 left-0 w-full h-full intro-bg max-sm:hidden z-0"
                />

                <img
                    src="/images/hand-cover.png"
                    alt="background"
                    className=" hand-cover absolute top-0 left-0 w-full h-full  object-cover max-sm:hidden z-1"
                />

                <img
                    src="/images/hand-mobile.png"
                    alt="background"
                    className="hidden w-full h-auto max-sm:block"
                />
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="126"
                    height="126"
                    viewBox="0 0 126 126"
                    fill="none"
                    className="introduction-decor-1"
                >
                    <circle cx="63" cy="63" r="63" fill="#ED1B2F" />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    viewBox="0 0 50 50"
                    fill="none"
                    className="introduction-decor-2"
                >
                    <circle cx="25" cy="25" r="24.5" stroke="white" />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="94"
                    height="94"
                    viewBox="0 0 94 94"
                    fill="none"
                    className="introduction-decor-3"
                >
                    <circle cx="47" cy="47" r="47" fill="#8DC63F" />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1599"
                    height="320"
                    viewBox="0 0 1599 320"
                    fill="none"
                    className="introduction-decor-5"
                >
                    <g style={{ mixBlendMode: "darken" }} opacity="0.8">
                        <path
                            d="M1623 0.675781C1623 125.984 518.667 194.902 -14 211.197V267.176C808.5 352.176 1268.5 325.482 1623 242.176V0.675781Z"
                            fill="url(#paint0_linear_17454_3110)"
                        />
                    </g>
                    <defs>
                        <linearGradient
                            id="paint0_linear_17454_3110"
                            x1="184.702"
                            y1="159.965"
                            x2="1468.36"
                            y2="365.084"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#328AE2" />
                            <stop offset="1" stopColor="#FF0D39" />
                        </linearGradient>
                    </defs>
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1599"
                    height="301"
                    viewBox="0 0 1599 301"
                    fill="none"
                    className="introduction-decor-4"
                >
                    <g style={{ mixBlendMode: "darken" }} opacity="0.8">
                        <path
                            d="M1623 0.675781C1623 125.984 518.667 194.902 -14 211.197V267.176C808.5 352.176 1268.5 255.982 1623 172.676V0.675781Z"
                            fill="url(#paint0_linear_17459_770)"
                        />
                    </g>
                    <defs>
                        <linearGradient
                            id="paint0_linear_17459_770"
                            x1="184.702"
                            y1="150.452"
                            x2="1464.19"
                            y2="367.889"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#328AE2" />
                            <stop offset="1" stopColor="#FF0D39" />
                        </linearGradient>
                    </defs>
                </svg>

                <div className="introduction__layout z-50">
                    <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
                        <div className="flex flex-col gap-7">
                            <div className="introduction__text relative ">
                                <h1 className="introduction__company">
                                    Công ty Cổ phần Tập đoàn Ami&M Việt Nam
                                </h1>
                                <h2 className="introduction__title font-quick">
                                    Khởi nguồn từ Tình bằng hữu
                                </h2>
                                <div className="introduction__desc">
                                    <p className="md:text-xl relative z-10">
                                        Bắt đầu từ năm 2005 – thời điểm những
                                        người bạn cùng chung chí hướng chia sẻ
                                        những ý tưởng đầu tiên về AMITICAS, cùng
                                        nhau nỗ lực không ngừng nghỉ để đến
                                        9.9.2019, Ami&M chính thức đi vào hoạt
                                        động.
                                    </p>
                                    <p className="md:text-xl relative z-10">
                                        Tại Ami&M, chúng tôi được sống và làm
                                        việc hết mình! Được gắn bó và kết nối
                                        cũng những người bằng hữu mà chúng tôi
                                        gọi là ANH EM - AM, được bứt phá các
                                        giới hạn bản thân để phát triển, thoả
                                        sức thử thách và gắn bó nhiệt thành để
                                        cùng nhau kiến tạo các giá trị mà mình
                                        tin tưởng.
                                    </p>
                                </div>
                            </div>

                            <Button
                                className="md:w-80 md:h-16 w-60 h-12 z-50"
                                id="button"
                                text="Hành trình của Ami&M"
                            />
                        </div>
                    </header>
                </div>
            </section>
        </>
    );
};
