"use client";
import { Product } from "@/types/productTypes";
import Link from "next/link";
import { useState } from "react";
import { CgEditBlackPoint } from "react-icons/cg";
import { FiRepeat } from "react-icons/fi";
import { HiMiniDocumentCurrencyBangladeshi } from "react-icons/hi2";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoShareSocialOutline, IoStarOutline } from "react-icons/io5";
import { LiaMoneyCheckAltSolid } from "react-icons/lia";
interface ProductDetailsProps {
  product: Product;
}
const ProductDetailsData = ({ product }: ProductDetailsProps) => {
  const {
    name,
    main_price,
    discount_price,
    image,
    discount_percent,
    tag,
    slug,
  } = product;

  const [videoUrl, setVideoUrl] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(image[0]);

  const handleMainImageClick = (image: string) => {
    setSelectedImage(image);
    setVideoUrl("");
  };

  return (
    <section className="lg:grid grid-cols-2 mt-5 space-x-5">
      {/* image section */}
      <div className="flex flex-col-reverse lg:flex-row gap-2 h-[420px] md:h-[550px] lg:h-[480px] mb-10 sticky top-0">
        {/* Thumbnail list */}
        <div className="flex flex-row lg:flex-col gap-3 scrollbar-thin w-full lg:w-auto max-w-[320px]">
          {/* Main image thumbnail */}
          <img
            src={image[0]}
            alt="Main Image"
            onClick={() => handleMainImageClick(image[0])}
            className={`h-16 w-16 sm:h-24 sm:w-24 object-cover cursor-pointer rounded ${
              selectedImage === image[0] ? "ring-2 ring-borderColor" : ""
            }`}
          />

          {/* Other thumbnails */}
          {image?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Thumbnail ${index + 1}`}
              onClick={() => handleMainImageClick(img)}
              className={`h-16 w-16 sm:h-24 sm:w-24 object-cover cursor-pointer rounded ${
                selectedImage === img ? "ring-2 ring-borderColor" : ""
              }`}
            />
          ))}
        </div>

        {/* Image or Video preview */}

        <div className="relative aspect-[3/4] overflow-hidden group w-full">
          <div
            //   onMouseMove={handleMouseMove}
            //   onMouseLeave={handleMouseLeave}
            className="relative w-full h-full overflow-hidden"
          >
            <img
              src={selectedImage}
              alt="Main Preview"
              className={`w-full h-full object-cover transition-transform duration-300 rounded-md ${
                ""
                //   hoverPosition ? "scale-300" : ""
              }`}
              // style={{
              //   transformOrigin: hoverPosition
              //     ? `${hoverPosition.x}% ${hoverPosition.y}%`
              //     : "center",
              // }}
            />
          </div>
        </div>
      </div>

      {/* product details */}
      <section>
        {/* brands section */}
        <div className="flex items-center justify-between">
          <Link
            href={"/"}
            className="px-3 py-2 rounded border border-borderColor font-medium"
          >
            Brand: Apple
          </Link>

          {/* button */}
          <div
            className="flex items-center
           space-x-1.5"
          >
            <button className="px-3 py-2 rounded border border-borderColor text-xl">
              <FiRepeat />
            </button>
            <button className="px-3 py-2 rounded border border-borderColor text-xl">
              <IoMdHeartEmpty />
            </button>
            <button className="px-3 py-2 rounded border border-borderColor text-xl">
              <IoShareSocialOutline />
            </button>
          </div>
        </div>

        <div className="mt-5 bg-foreground p-3 rounded">
          <div className="md:flex justify-between">
            <div className="">
              {/* products name */}
              <h2 className="text-xl font-medium">{name}</h2>
              {/* short discription {variant, storage, color} */}
              <div className="bg-tertiary/20 border border-borderColor p-2 rounded mt-2 w-fit">
                <p className="text-sm">
                  <span>Blue Shadow </span>| <span>12/256GB</span> |{" "}
                  <span>Dual Sim</span>
                </p>
              </div>
            </div>

            {/* price section */}
            <div className="mt-2">
              <h3 className="font-semibold text-borderColor md:text-lg">
                BDT {main_price}
              </h3>
              <p className="line-through text-sm text-secondary/40 md:text-base">
                BDT {discount_percent}
              </p>
            </div>
          </div>

          {/* review section */}
          <div className="mt-2">
            <h2 className="flex items-center space-x-1 text-yellow-500 font-medium">
              <span className="space-x-2 text-xl"> 5</span> <IoStarOutline />{" "}
              <IoStarOutline /> <IoStarOutline />
              <IoStarOutline /> <IoStarOutline />
              <span className="text-xs text-secondary/40 mt-2">
                223 customer review
              </span>
            </h2>
          </div>

          {/* short details */}
          <div className="text-justify mt-2">
            <h2 className="text-sm font-semibold">
              Display:
              <span className="font-normal text-xs">
                6.9" LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision,
                2000 nits brightness
              </span>
            </h2>
            <h2 className="text-sm font-semibold">
              Build Quality:
              <span className="font-normal text-xs">
                Grade 5 titanium frame, Ceramic Shield (Mohs 4), IP68 certified
              </span>
            </h2>
            <h2 className="text-sm font-semibold">
              Performance:
              <span className="font-normal text-xs">
                Apple A18 Pro chip (3nm), 6-core GPU, iOS 18, USB-C Gen 2
              </span>
            </h2>
            <h2 className="text-sm font-semibold">
              Camera:
              <span className="font-normal text-xs">
                Triple-lens 48MP wide + 5x telephoto + ultrawide, ProRes, 3D
                video, LiDAR scanner
              </span>
            </h2>

            <h2 className="text-sm font-semibold">
              Battery & Charging:
              <span className="font-normal text-xs">
                4685mAh battery, 50% in 30 min, MagSafe, Qi2, reverse wired
                charging
              </span>
            </h2>
          </div>
        </div>

        {/* variant section */}
        <div className="mt-3 bg-foreground p-3 rounded">
          <h2 className="md:text-lg font-semibold">
            Color: <span className="font-normal text-sm">Blue</span>
          </h2>

          {/* variant image */}
          <div className="flex items-center space-x-2 my-2">
            {image?.map((img, index) => (
              <div className="h-16 w-16">
                <img
                  key={index}
                  src={img}
                  alt={`image-${index}`}
                  className="h-full w-full rounded-md"
                />
              </div>
            ))}
          </div>

          {/* variant */}
          <div className="mt-2">
            <h2 className="font-semibold uppercase">Region/Variant</h2>
            <div className="flex flex-col md:flex-row md:items-center gap-2 mt-2">
              <span className="bg-tertiary px-2 py-1 rounded w-fit text-xs">
                USA (Dual e-Sim)
              </span>
              <span className="bg-background border border-borderColor px-2 py-1 rounded w-fit text-xs">
                SG/UAE (Sim + e-Sim)
              </span>
              <span className="bg-background border border-borderColor px-2 py-1 rounded w-fit text-xs">
                USA (Sim + e-Sim)
              </span>
            </div>
          </div>

          {/* storege */}
          <div className="flex items-center space-x-2.5 mt-3">
            <h2 className="uppercase font-semibold text-sm ">Srorege :</h2>{" "}
            <span className="font-normal bg-tertiary text-sm px-2 py-1 rounded">
              256GB
            </span>
            <span className="font-normal bg-background border border-borderColor text-sm rounded px-2 py-1">
              512GB
            </span>
            <span className="font-normal bg-background border border-borderColor text-sm rounded px-2 py-1">
              1TB
            </span>
          </div>
        </div>

        {/* booking price */}
        <div className=" mt-3 grid grid-cols-3 space-x-2">
          <div className="bg-foreground rounded p-2 flex flex-col items-center text-center space-y-1">
            <LiaMoneyCheckAltSolid />
            <p className="text-xs">Minimum Booking</p>
            <h3 className="text-sm font-semibold">10000 BDT</h3>
          </div>

          <div className="bg-foreground rounded p-2 flex flex-col items-center  text-center space-y-1">
            <CgEditBlackPoint />
            <p className="text-xs">Purchase Points</p>
            <h3 className="text-sm font-semibold">1000 BDT</h3>
          </div>

          <div className="bg-foreground rounded p-2 flex flex-col items-center  text-center space-y-1">
            <HiMiniDocumentCurrencyBangladeshi />
            <p className="text-xs">EMI Available</p>
            <h3 className="text-sm font-semibold">Details</h3>
          </div>
        </div>

        {/* price & ofer price */}
        <div className="mt-4"></div>
      </section>
    </section>
  );
};

export default ProductDetailsData;
