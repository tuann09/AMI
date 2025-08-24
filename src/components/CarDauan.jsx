import React from "react";

export const CarDauan = () => {
    const cardDauan = [
        {
            img: "https://amigroup.com.vn/wp-content/uploads/2024/07/section-dau-an-item-1.svg",
            number: "686",
            text: " tỷ",
            desc: "Tổng tài sản và Vốn chủ sở hữu",
        },
        {
            img: "https://amigroup.com.vn/wp-content/uploads/2024/07/section-dau-an-item-2.svg",
            number: "68+",
            desc: "Sự kiện văn hoá và phát triển đội ngũ",
        },
        {
            img: "https://amigroup.com.vn/wp-content/uploads/2024/07/section-dau-an-item-3.svg",
            number: "6",
            text: " triệu",
            desc: "Bước chân trên vùng đất dự án",
        },
        {
            img: "https://amigroup.com.vn/wp-content/uploads/2024/07/section-dau-an-item-4.svg",
            number: "20+",
            desc: "Dự án trọng điểm",
        },
        {
            img: "https://amigroup.com.vn/wp-content/uploads/2024/07/section-dau-an-item-5.svg",
            number: "05",
            text: " văn phòng",
            desc: "Trên các tỉnh thành",
        },
    ];
    return (
        <div className="item-container">
            {cardDauan.map((card, index) => (
                <div className="item" key={index}>
                    <div className="image-container">
                        <img src={card.img} alt="" className="lozad" />
                    </div>
                    <div className="content-container">
                        <div className="normal-text">
                            <p>
                                <strong>{card.number}</strong>
                                {card.text}
                            </p>
                        </div>
                        <div className="hover-text">
                            <p>
                                <strong>{card.number}</strong>
                                {card.text}
                            </p>
                        </div>
                        <p>{card.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};
