import React from "react";

const Button = ({ text, className }) => {
    return (
        <a className={`${className ?? ""} cta-wrapper`}>
            <div className="cta-button group">
                <p className="text">{text}</p>
                <div className="arrow-wrapper">
                    <img src="/images/arrow-right.svg" alt="arrow" />
                </div>
            </div>
        </a>
    );
};

export default Button;
