import React from "react";
import { Poppins } from "next/font/google";

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type TitleProps = {
  title: string;
  paragraph?: string;
  className?: string;
};

const Title: React.FC<TitleProps> = ({ title, paragraph, className }) => {
  return (
    <div className="title-wrapper">
      <h2
        className={`Lunar text-8xl uppercase tracking-wider mb-2 ${className}`}
      >
        {title}
      </h2>
      {paragraph && (
        <p className={` ${className} ${poppins.className}`}>{paragraph}</p>
      )}
    </div>
  );
};

export default Title;
