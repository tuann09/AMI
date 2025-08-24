import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Hero = () => {
    useGSAP(() => {
        gsap.fromTo(
            ".hero-text h2 span",
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                stagger: 0.2,
                duration: 1,
                ease: "power2.inOut",
            }
        );
    });
    return (
        <section id="hero" className="relative overflow-hidden ">
            <div className="hero__background">
                <div className="relative">
                    <img
                        src="/images/bg.png"
                        alt="background"
                        className="object-cover max-xl:h-screen max-md:object-[70%_100%]"
                    />
                    <div className="hero__cover absolute top-0 left-0 flex items-end justify-center max-lg:h-screen ">
                        <img
                            src="/images/people.png"
                            alt="people"
                            className="w-full h-full object-cover object-bottom max-md:object-[70%_100%] z-20"
                        />
                        <div className="absolute inset-0 overflow-hidden">
                            <img
                                src="/images/decor.png"
                                alt=""
                                className="decor-img z-1"
                            />
                            <img
                                src="/images/decor3.svg"
                                alt=""
                                className="absolute top-21 left-18 max-lg:hidden z-20 "
                            />
                            <img
                                src="/images/decor2.svg"
                                alt=""
                                className="absolute top-[6.5%] right-[-0.5%] max-sm:top-[24%] max-sm:right-[2%] max-sm:w-[13%] max-md:w-[10%] max-lg:w-[5%] max-xl:w-[10%]"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-layout">
                <header className="absolute top-[60%] left-[7%] max-xl:top-[78%] z-20">
                    <div className="hero-text">
                        <h2 className="font-quick font-[700] text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.3]">
                            <span className="inline-block">ĐỒNG HÀNH</span>
                            <br />
                            <span className="inline-block">
                                KHỞI THỊNH VƯỢNG!
                            </span>
                        </h2>
                    </div>
                </header>
            </div>
        </section>
    );
};
export default Hero;
