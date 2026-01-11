import Image from "next/image";
import Link from "next/link";
import Title from "../ui/Title";

const CtaSection = () => {
  return (
    <section className="w-full h-full bg-black relative z-8">
      <div
        className="w-full flex justify-center items-center"
        style={{
          backgroundImage: `url("/image/models/side-looks.png")`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          height: "60vh",
        }}
      ></div>
      <div className="absolute text-center inset-0 flex justify-center items-center w-1/2 mx-auto px-4 z-10">
        <Title
          title="Choose Your Style"
          paragraph="Can be judge once you wear a fancy dress. And let them judge, what if they may not be able to judge."
          className="text-black"
        />
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-[#E8EADE] to-transparent h-full"></div>
    </section>
  );
};

export default CtaSection;
