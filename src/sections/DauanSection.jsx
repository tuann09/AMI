import React from "react";
import TitleHeader from "../components/TitleHeader";
import { CarDauan } from "../components/CarDauan";

export const DauanSection = () => {
    return (
        <section className="section-dau-an">
            <div className="left-col">
                <TitleHeader sub="TỪNG BƯỚC PHÁT TRIỂN" />
                <div className="content-container">
                    <h2>Dấu ấn Ami&M</h2>
                    <p>
                        Phía sau những con số là hành trình nỗ lực không ngừng
                        của đội ngũ những Người đồng hành cùng chung giá trị,
                        sát cánh bên nhau, tin tưởng nhau, và từng ngày phấn đấu
                        cho mục tiêu chung.
                    </p>
                </div>
            </div>

            <div className="right-col">
                <CarDauan />
            </div>
        </section>
    );
};
