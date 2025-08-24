import React, { useRef } from "react";
import TitleHeader from "../components/TitleHeader";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules"; // ✅ đúng

// Import CSS
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Button from "../components/Button";

export const LinhvucSection = () => {
    const swiperRef = useRef(null);

    const slides = [
        {
            id: 1,
            img: "https://amigroup.com.vn/wp-content/uploads/2024/09/He-sinh-thai_AmiInvestment.webp",
            logoWhite:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-investment-white.svg",
            logoBlue:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-investment-blue.svg",
            alt: "Ami Investment",
        },
        {
            id: 2,
            img: "https://amigroup.com.vn/wp-content/uploads/2024/09/He-sinh-thai_AmiWealthManagement.webp",
            logoWhite:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-wealth-management-white.svg",
            logoBlue:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-wealth-management-blue.svg",
            alt: "Ami Wealth Management",
        },
        {
            id: 3,
            img: "https://amigroup.com.vn/wp-content/uploads/2024/09/He-sinh-thai_AmiTraining.webp",
            logoWhite:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-training-white.svg",
            logoBlue:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-training-blue.svg",
            alt: "Ami Training",
        },
        {
            id: 4,
            img: "https://amigroup.com.vn/wp-content/uploads/2024/09/AmiM-Hospitality.png",
            logoWhite:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-hospitality-white.svg",
            logoBlue:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-hospitality-blue.svg",
            alt: "Ami Hospitality",
        },
        {
            id: 5,
            img: "https://amigroup.com.vn/wp-content/uploads/2024/09/He-sinh-thai_AmiConsulting.webp",
            logoWhite:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-consulting-white.svg",
            logoBlue:
                "https://amigroup.com.vn/wp-content/uploads/2025/06/logo-consulting-blue.svg",
            alt: "Ami Consulting",
        },
    ];
    return (
        <section className="linhvuc-section">
            <img
                alt=""
                className="section-bg lozad"
                src="/images/section-linh-vuc-dau-tu-bg.webp"
                data-loaded="true"
            />
            <svg
                className="linhvuc-decor-1"
                width="559"
                height="475"
                viewBox="0 0 559 475"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <ellipse
                    opacity="0.3"
                    cx="278.939"
                    cy="278.366"
                    rx="278.939"
                    ry="278.366"
                    transform="matrix(-1 0 0 1 558.062 0.943359)"
                    fill="url(#paint0_linear_11728_50391)"
                ></ellipse>
                <defs>
                    <linearGradient
                        id="paint0_linear_11728_50391"
                        x1="578.62"
                        y1="-123.48"
                        x2="146.243"
                        y2="450.116"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#3E4089"></stop>
                        <stop offset="0.339482" stopColor="#3E4089"></stop>
                        <stop
                            offset="1"
                            stopColor="#3E4089"
                            stopOpacity="0"
                        ></stop>
                    </linearGradient>
                </defs>
            </svg>

            <img
                alt=""
                className="linhvuc-decor-2 lozad"
                src="/images/section-linh-vuc-dau-tu-deco-2.webp"
                data-loaded="true"
            />

            <svg
                className="linhvuc-decor-3"
                xmlns="http://www.w3.org/2000/svg"
                width="1334"
                height="814"
                viewBox="0 0 1334 814"
                fill="none"
            >
                <path
                    opacity="0.9"
                    d="M0 813.676L1334 813.676L1334 0.675787L-7.10747e-05 0.675903L0 813.676Z"
                    fill="url(#paint0_linear_11728_50397)"
                ></path>
                <defs>
                    <linearGradient
                        id="paint0_linear_11728_50397"
                        x1="666.032"
                        y1="119.074"
                        x2="666.032"
                        y2="384.483"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="white"></stop>
                        <stop
                            offset="1"
                            stopColor="white"
                            stopOpacity="0"
                        ></stop>
                    </linearGradient>
                </defs>
            </svg>

            <div className="heading-container">
                <TitleHeader
                    sub="HỆ SINH THÁI AMI&M"
                    strong1=" Ami&amp;M là đối tác tư vấn – đầu tư 
                        bền vững, phát triển dịch vụ cao cấp và nâng tầm giáo
                        dục trải nghiệm."
                />

                <p className="content">
                    Với hệ sinh thái tối ưu, Ami&amp;M truyền cảm hứng kiến tạo
                    sự thịnh vượng đích thực cho những Người đồng hành và vun
                    đắp di sản xứng tầm cho thế hệ tương lai.
                </p>
            </div>

            <div className="slide-container">
                <Swiper
                    modules={[Pagination, Autoplay]}
                    slidesPerView={1}
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    loop
                    autoplay={{
                        delay: 3000, // 3 giây đổi slide
                        disableOnInteraction: false, // vẫn chạy sau khi user swipe
                    }}
                    className="swiper-container"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            <img
                                src={slide.img}
                                alt={slide.alt}
                                className="section-bg-img"
                                width={1037}
                                height={1037}
                            />{" "}
                            <div class="swiper-slide-deco"></div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="slide-content-container">
                    <div
                        className="slide-content"
                        style={{ pointerEvents: "none" }}
                    >
                        <img
                            width={1}
                            height={1}
                            src="https://amigroup.com.vn/wp-content/uploads/2025/06/logo-investment-white.svg"
                            className="attachment-full size-full"
                            alt="Ami&M Investment"
                            decoding="async"
                        />
                        <p>
                            <strong>Đầu tư Bất động sản,</strong>
                            <br />
                            <strong>Đầu tư Tài chính và M&amp;A</strong>
                        </p>
                        <a
                            href=""
                            className="primary-btn"
                            data-backup-href="#linhvuc"
                        >
                            <p>Tìm hiểu thêm</p>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="13"
                                viewBox="0 0 14 13"
                                fill="none"
                            >
                                <g clipPath="url(#clip0_14312_1824)">
                                    <path
                                        d="M7 0.598633C7 1.23293 7.59585 2.18209 8.1982 2.97922C8.97385 4.00552 9.89954 4.90208 10.9617 5.58661C11.7575 6.09918 12.7238 6.59122 13.5 6.59122M7 12.5986C7 11.9643 7.59585 11.0152 8.1982 10.218C8.97385 9.1918 9.89954 8.29518 10.9617 7.61066C11.7575 7.09809 12.7238 6.60604 13.5 6.60604M13.5 6.59863H0.5"
                                        stroke="white"
                                        strokeWidth="1.5"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="clip0_14312_1824">
                                        <rect
                                            width="13"
                                            height="12"
                                            fill="white"
                                            transform="translate(0.5 0.598633)"
                                        />
                                    </clipPath>
                                </defs>
                            </svg>
                            <div className="btn-round-deco"></div>
                        </a>
                    </div>
                </div>

                <button className="pagination-btn pagination-btn-1">
                    <div className="image-container">
                        <img
                            width={1}
                            height={1}
                            src="https://amigroup.com.vn/wp-content/uploads/2025/06/logo-investment-blue.svg"
                            className="attachment-full size-full"
                            alt="Ami&M Investment"
                            decoding="async"
                        />
                    </div>
                    <div className="pagination-btn-deco"></div>
                </button>
                <button className="pagination-btn pagination-btn-2">
                    <div className="image-container">
                        <img
                            width={1}
                            height={1}
                            src="https://amigroup.com.vn/wp-content/uploads/2025/06/logo-investment-blue.svg"
                            className="attachment-full size-full"
                            alt="Ami&M Investment"
                            decoding="async"
                        />
                    </div>
                    <div className="pagination-btn-deco"></div>
                </button>
                <button className="pagination-btn pagination-btn-3">
                    <div className="image-container">
                        <img
                            width={1}
                            height={1}
                            src="https://amigroup.com.vn/wp-content/uploads/2025/06/logo-investment-blue.svg"
                            className="attachment-full size-full"
                            alt="Ami&M Investment"
                            decoding="async"
                        />
                    </div>
                    <div className="pagination-btn-deco"></div>
                </button>
                <button className="pagination-btn pagination-btn-4">
                    <div className="image-container">
                        <img
                            width={1}
                            height={1}
                            src="https://amigroup.com.vn/wp-content/uploads/2025/06/logo-investment-blue.svg"
                            className="attachment-full size-full"
                            alt="Ami&M Investment"
                            decoding="async"
                        />
                    </div>
                    <div className="pagination-btn-deco"></div>
                </button>
                <button className="pagination-btn pagination-btn-5 pagination-btn-active">
                    <div className="image-container">
                        <img
                            width={1}
                            height={1}
                            src="https://amigroup.com.vn/wp-content/uploads/2025/06/logo-consulting-white.svg"
                            className="attachment-full size-full"
                            alt="Ami Consulting"
                            decoding="async"
                        />
                        <img
                            width={1}
                            height={1}
                            src="https://amigroup.com.vn/wp-content/uploads/2025/06/logo-consulting-blue.svg"
                            className="attachment-full size-full"
                            alt="Ami Consulting"
                            decoding="async"
                        />
                    </div>
                    <div className="pagination-btn-deco"></div>
                </button>
            </div>
        </section>
    );
};
