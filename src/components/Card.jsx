import React from "react";
import { sumenhCard } from "../constants";

export const Card = () => {
    return (
        <div className="item-container space-y-12">
            {sumenhCard.map((card, index) => (
                <div
                    key={index}
                    className="mid-item card backdrop-blur-md rounded-xl flex flex-col text-center"
                >
                    <div className="card-img">
                        <img src={card.img} alt={card.title} />
                    </div>
                    <h3 className="card-title font-quick ">{card.title}</h3>
                    <p className="card-desc text-sm opacity-80">{card.desc}</p>
                </div>
            ))}
        </div>
    );
};
