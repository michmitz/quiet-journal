import React from "react";
import Image from "next/image";

interface EntryProps {
  date: string;
  text: string;
  image: string;
  imageSize?: "list" | "detail";
  // layoutStyle?: any;
}

export const Entry: React.FC<EntryProps> = ({
  date,
  text,
  image,
  imageSize,
}) => {
  return (
    <div className="border h-full w-full font-arimo">
      <p className="font-bold text-2xl">{date}</p>
      <p className="font-bold text-neutral-800">{text}</p>
      <Image
        src={image}
        alt="Entry Image"
        className=""
        width={`${imageSize === "list" ? 50 : 300}`}
        height={`${imageSize === "list" ? 50 : 500}`}
      />
    </div>
  );
};
