import Image from "next/image";

export default function PlaceholderImage() {
  return (
    <div className="w-40">
      <Image
        src="https://via.placeholder.com/150"
        alt="Placeholder"
        width={150}
        height={150}
        className="rounded-md"
      />
    </div>
  );
}
