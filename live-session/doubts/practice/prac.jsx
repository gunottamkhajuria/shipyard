import Image from "next/image";

export default function Page() {
  return (
    <Image
      src="/pasta-orignal.png"
      alt="Pasta topped with herbs"
      width={1200}
      height={800}
      style={{ width: "100%", height: "auto" }}
    />
  );
}