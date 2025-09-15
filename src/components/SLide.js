'use client'
import Image from "next/image";


export default function Slide({imageUrl,title,mainTitle,price}){
return(
<div className="outline-none border-none relative">
    <div className="absolute left-[10px] top-[50%] md:left-[70px] max-w-[250px] sm:max-w-[700px] -translate-y-[50%] space-y-2 lg:space-y-4 p-4 sm:p-2 sm:bg-transparent bg-gray-100/40 rounded-md sm:rounded-none">
    <div className="text-primary text-[14px] lg:text-[48px] uppercase ">
        {title}
    </div>
    <div className="text-[16px] md:text-[400px] lg:text-[54px] font-semibold leading-[1.2] uppercase ">
  {mainTitle}
</div>

    <div className="text-[12px] md:text-[24px] lg:text-[20px] font-medium  flex items-center gap-2">
        <span className="text-[10px] md:text-[40px] lg:text-[26px] ">
            starting at {""}
        </span>
        <span className=" font-semibold text-[14px] md:text-[28px] lg:text-[34px]">
        {price}
        </span>
    </div>
    <div>
        <button className="bg-primary text-white text-[10px] md:text-[20px] lg:text-[16px] font-medium px-4 py-2 rounded-sm hover:bg-secondary transition cursor-pointer">
            shop now
        </button>
    </div>
</div>
<div>
    <Image
    className="w-full h-[300px] md:h-auto rounded-xl  object-cover abject-right md:object-left-bottom"
    src={imageUrl}
    alt="banner"
    width={2000}
    height={2000}
    />
</div>
</div>
)
}