import React from "react";

export const BanghuuSection = () => {
    return (
        <section className="section-tinh-bang-huu">
            <img
                src="https://amigroup.com.vn/wp-content/uploads/2024/07/section-su-menh-item-1-1.webp"
                alt=""
                className="lozad"
            />
            <div className="section-deco section-deco-1"></div>
            <div className="section-deco section-deco-1"></div>

            {/* Desktop */}
            <div className="content-container-desktop">
                <h3>
                    <div>
                        <p>“Tình bằng hữu, sự chính trực và tinh thần</p>
                    </div>
                    <div>
                        <p>
                            tự nâng tầm hun đúc nên sức mạnh của một tổ chức{" "}
                            <strong>
                                {"không".split("").map((ch, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            position: "relative",
                                            display: "inline-block",
                                            opacity: 1, // ✅ hiện chữ rõ
                                        }}
                                    >
                                        {ch}
                                    </span>
                                ))}{" "}
                                {"ngừng".split("").map((ch, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            position: "relative",
                                            display: "inline-block",
                                            opacity: 1,
                                        }}
                                    >
                                        {ch}
                                    </span>
                                ))}
                            </strong>
                        </p>
                    </div>
                    <div>
                        <p>
                            <strong>
                                {"phát".split("").map((ch, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            position: "relative",
                                            display: "inline-block",
                                            opacity: 1,
                                        }}
                                    >
                                        {ch}
                                    </span>
                                ))}{" "}
                                {"triển".split("").map((ch, i) => (
                                    <span key={i} style={{ opacity: 1 }}>
                                        {ch}
                                    </span>
                                ))}{" "}
                                {"và".split("").map((ch, i) => (
                                    <span key={i} style={{ opacity: 1 }}>
                                        {ch}
                                    </span>
                                ))}{" "}
                                {"kiến".split("").map((ch, i) => (
                                    <span key={i} style={{ opacity: 1 }}>
                                        {ch}
                                    </span>
                                ))}{" "}
                                {"tạo".split("").map((ch, i) => (
                                    <span key={i} style={{ opacity: 1 }}>
                                        {ch}
                                    </span>
                                ))}{" "}
                                {"giá".split("").map((ch, i) => (
                                    <span key={i} style={{ opacity: 1 }}>
                                        {ch}
                                    </span>
                                ))}{" "}
                                {"trị.”".split("").map((ch, i) => (
                                    <span key={i} style={{ opacity: 1 }}>
                                        {ch}
                                    </span>
                                ))}
                            </strong>
                        </p>
                    </div>
                </h3>
            </div>

            {/* Mobile */}
            <div className="content-container-mobile">
                <h3>
                    <p>“Tình bằng hữu, sự chính trực và tinh thần</p>
                    <p>
                        tự nâng tầm hun đúc nên sức mạnh của một tổ chức{" "}
                        <strong>không ngừng</strong>
                    </p>
                    <p>
                        <strong>phát triển và kiến tạo giá trị.”</strong>
                    </p>
                </h3>
            </div>
        </section>
    );
};
