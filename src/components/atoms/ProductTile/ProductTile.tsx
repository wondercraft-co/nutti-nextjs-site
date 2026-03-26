import { cn } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import LabelsModal from "../LabelsModal";
import ProductTileDecor from "../ProductTileDecor";

interface IProductTileProps {
  name: string;
  image: string;
  modalImageUrl: string;
  className?: string;
  href?: string;
}

const ProductTile = ({
  name,
  image,
  modalImageUrl,
  className,
  href,
}: IProductTileProps) => {
  return (
    <div
      className={cn(
        "product-tile bg-gradient-to-t rounded-3xl aspect-square relative flex items-center justify-center shadow-xl overflow-hidden",
        className
      )}
    >
      <ProductTileDecor />
      {href && (
        <Link
          href={href}
          className="absolute inset-0 z-20 rounded-3xl"
          aria-label={`Ver producto ${name}`}
        />
      )}
      <Image
        src={image}
        alt={name}
        width={300}
        height={300}
        className="-mt-14 relative z-10"
      />
      <div className="absolute bottom-3 text-white text-center">
        <div className=" uppercase font-bold text-lg">{name}</div>
        <div className="relative z-30">
          <LabelsModal imageUrl={modalImageUrl} />
        </div>
      </div>
    </div>
  );
};
export default ProductTile;
