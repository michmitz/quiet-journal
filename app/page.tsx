import { EntryList } from "./components/EntryList";
import { mockData } from "./data/mockData";

export default function Home() {
  return (
    <div className="flex min-h-screen border overflow-scroll items-center justify-center font-arimo bg-[url('/background.jpg')] bg-fixed bg-contain">
      <main className="flex flex-col w-full max-w-5xl flex-col items-center justify-between py-32 px-16 sm:items-start border">
        <h1 className="text-2xl font-extrabold leading-normal text-neutral-800 md:text-1xl">
          My Journal
        </h1>
        <EntryList data={mockData} />
      </main>
    </div>
  );
}
