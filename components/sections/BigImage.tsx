import Image from "next/image";
import Title from "../ui/Title";

const BigImage = () => {
  return (
    <section className="w-full h-full bg-black relative z-8">
      <div
        className="w-full flex justify-center items-center"
        style={{
          backgroundImage: `url("/image/models/smiling.png")`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          height: "100vh",
        }}
      >
        {/* <Image
          src={"/image/models/smiling.png"}
          alt="Big Image"
          height={1000}
          width={1000}
          className="h-[120vh] object-top w-screen object-cover"
        /> */}
        <div className="fixed inset-0 flex justify-center items-center w-1/2 px-4">
          <Title
            title="Smart Shopping, Smart looks"
            paragraph="Can be judge once you wear a fancy dress. And let them judge, what if they may not be able to judge."
            className="text-black"
          />
        </div>
      </div>
    </section>
  );
};

export default BigImage;
