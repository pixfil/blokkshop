"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { GridTileImage } from "components/grid/tile";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

export function Gallery({
  images,
}: {
  images: { src: string; altText: string }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const imageIndex = searchParams.has("image")
    ? parseInt(searchParams.get("image")!)
    : 0;

  const updateImage = (index: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("image", index);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const nextImageIndex = imageIndex + 1 < images.length ? imageIndex + 1 : 0;
  const previousImageIndex =
    imageIndex === 0 ? images.length - 1 : imageIndex - 1;

  const buttonClassName =
    "h-full px-6 transition-all ease-in-out hover:scale-110 hover:text-black flex items-center justify-center";

  return (
    <form>
      <div className="flex flex-col-reverse gap-4 lg:flex-row">
        {/* Thumbnails - vertical on desktop, horizontal on mobile */}
        {images.length > 1 ? (
          <ul className="flex items-center gap-2 overflow-auto py-1 lg:flex-col lg:overflow-y-auto lg:py-0">
            {images.map((image, index) => {
              const isActive = index === imageIndex;
              return (
                <li key={image.src} className="h-20 w-20 flex-none">
                  <button
                    formAction={() => updateImage(index.toString())}
                    aria-label="Sélectionner l'image"
                    className="h-full w-full"
                  >
                    <GridTileImage
                      alt={image.altText}
                      src={image.src}
                      width={80}
                      height={80}
                      active={isActive}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}

        {/* Main image with zoom on hover */}
        <div className="relative aspect-square h-full max-h-[550px] w-full overflow-hidden">
          {images[imageIndex] && (
            <Image
              className="h-full w-full object-contain transition-transform duration-300 ease-in-out hover:scale-110"
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              alt={images[imageIndex]?.altText as string}
              src={images[imageIndex]?.src as string}
              priority={true}
            />
          )}

          {images.length > 1 ? (
            <div className="absolute bottom-[15%] flex w-full justify-center">
              <div className="mx-auto flex h-11 items-center rounded-full border border-white bg-neutral-50/80 text-neutral-500 backdrop-blur-sm">
                <button
                  formAction={() => updateImage(previousImageIndex.toString())}
                  aria-label="Image précédente"
                  className={buttonClassName}
                >
                  <ArrowLeftIcon className="h-5" />
                </button>
                <div className="mx-1 h-6 w-px bg-neutral-500"></div>
                <button
                  formAction={() => updateImage(nextImageIndex.toString())}
                  aria-label="Image suivante"
                  className={buttonClassName}
                >
                  <ArrowRightIcon className="h-5" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}
