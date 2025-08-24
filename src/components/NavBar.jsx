import React, { useEffect, useState } from "react";
import { Toggle } from "./Toggle";

const NavBar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [showGoTop, setShowGoTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10;
            setScrolled(isScrolled);

            setShowGoTop(window.scrollY > 900);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleGoTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
            <div className="inner">
                <a href="#hero" className="logo">
                    <img src="/images/Logo.svg" alt="" />
                </a>

                <div className="menu">
                    <Toggle />
                    <button className="menu-draw">
                        <p>MENU</p>
                        <svg
                            width="14"
                            height="10"
                            viewBox="0 0 14 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <line
                                y1="1.54528"
                                x2="14"
                                y2="1.54528"
                                stroke="#F9F9F9"
                                strokeWidth="1.27273"
                            ></line>
                            <line
                                y1="5.36364"
                                x2="14"
                                y2="5.36364"
                                stroke="#F9F9F9"
                                strokeWidth="1.27273"
                            ></line>
                            <line
                                y1="9.18151"
                                x2="14"
                                y2="9.18151"
                                stroke="#F9F9F9"
                                strokeWidth="1.27273"
                            ></line>
                        </svg>
                    </button>
                </div>
            </div>

            {/* Nút Go To Top */}
            {showGoTop && (
                <button
                    onClick={handleGoTop}
                    className="go-top-btn flex items-center justify-center absolute bottom-[-450px] right-8"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                        className="w-4 h-4 "
                    >
                        <path
                            d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"
                            fill="#f4475c"
                        ></path>
                    </svg>
                </button>
            )}
        </header>
    );
};

export default NavBar;
