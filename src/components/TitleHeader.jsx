const TitleHeader = ({
    title,
    title2,
    strong1,
    strong2,
    sub,
    className = "",
    strongTag: StrongTag = "p",
}) => {
    return (
        <div className=" items-center gap-5">
            <h4 className="subtitle flex items-center gap-3">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="6"
                    height="7"
                    viewBox="0 0 6 7"
                    fill="none"
                >
                    <circle cx="3" cy="3.67578" r="3" fill="#165BB8"></circle>
                </svg>
                <p>{sub}</p>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="6"
                    height="7"
                    viewBox="0 0 6 7"
                    fill="none"
                >
                    <circle cx="3" cy="3.67578" r="3" fill="#165BB8"></circle>
                </svg>
            </h4>
            <div className={`text-center font-quick ${className}`}>
                <h2 className="title-normal">
                    {title}
                    <StrongTag className="title-strong font-bold bg-gradient-to-r from-blue-500 to-red-500 bg-clip-text text-transparent ">
                        {strong1}
                    </StrongTag>
                    <StrongTag className="title-strong font-bold bg-gradient-to-r from-blue-500 to-red-500 bg-clip-text text-transparent">
                        {strong2}
                    </StrongTag>
                    {title2}
                </h2>
            </div>
        </div>
    );
};

export default TitleHeader;
