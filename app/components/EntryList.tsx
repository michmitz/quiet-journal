import React from "react";
import { Entry } from "./Entry";

export interface EntryData {
  date: string;
  text: string;
  image: string;
}

interface EntryListProps {
  data: Array<EntryData>;
}

export const EntryList: React.FC<EntryListProps> = ({ data }) => {
  return (
    <div className="flex flex-row gap-4">
      {data.map((entry, index) => (
        <Entry
          key={index}
          date={entry.date}
          text={entry.text}
          image={entry.image}
          imageSize="list"
        />
      ))}
    </div>
  );
};
