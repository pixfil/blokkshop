"use client";

import { ArrowLeftIcon, ArrowRightIcon, PlayIcon } from "@heroicons/react/24/outline";
import { GridTileImage } from "components/grid/tile";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import type { MediaItem } from "lib/shopify/types";

type GalleryImage = { src: string; altText: string };
type GalleryMedia = {
  type: 'image' | 'video' | 'external_video';
  src: string;
  altText: string;
  // Video-specific
  videoSrc?: string;
  host?: string;
  originUrl?: string;
  previewImage?: string;
};

function mediaToGalleryItems(
  images: GalleryImage[],
  media?: MediaItem[],
): GalleryMedia[] {
  // If media contains videos, build a combined list
  if (media && media.length > 0) {
    const hasVideo = media.some(
      (m) => m.mediaContentType === 'VIDEO' || m.mediaContentType === 'EXTERNAL_VIDEO',
    );

    if (hasVideo) {
      return media.map((m) => {
        if (m.mediaContentType === 'VIDEO') {
          const bestSource = m.sources?.[0];
          return {
            type: 'video' as const,
            src: m.previewImage?.url || '',
            altText: m.alt || '',
            videoSrc: bestSource?.url,
            previewImage: m.previewImage?.url,
          };
        }
        if (m.mediaContentType === 'EXTERNAL_VIDEO') {
          return {
            type: 'external_video' as const,
            src: m.previewImage?.url || '',
            altText: m.alt || '',
            host: m.host,
            originUrl: m.originUrl,
            previewImage: m.previewImage?.url,
          };
        }
        // IMAGE
        return {
          type: 'image' as const,
          src: m.image?.url || '',
          altText: m.alt || m.image?.altText || '',
        };
      }).filter((m) => m.src);
    }
  }

  // Fallback to images array
  return images.map((img) => ({
    type: 'image' as const,
    src: img.src,
    altText: img.altText,
  }));
}

function getEmbedUrl(originUrl?: string, host?: string): string | null {
  if (!originUrl) return null;
  if (host === 'YOUTUBE') {
    const match = originUrl.match(/(?:v=|\/embed\/|youtu\.be\/)([^&?/]+)/);
    if (match?.[1]) return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
  }
  if (host === 'VIMEO') {
    const match = originUrl.match(/vimeo\.com\/(\d+)/);
    if (match?.[1]) return `https://player.vimeo.com/video/${match[1]}?autoplay=1`;
  }
  return null;
}

export function Gallery({
  images,
  media,
}: {
  images: { src: string; altText: string }[];
  media?: MediaItem[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const imageIndex = searchParams.has("image")
    ? parseInt(searchParams.get("image")!)
    : 0;

  const galleryItems = mediaToGalleryItems(images, media);

  const updateImage = (index: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("image", index);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const nextImageIndex = imageIndex + 1 < galleryItems.length ? imageIndex + 1 : 0;
  const previousImageIndex =
    imageIndex === 0 ? galleryItems.length - 1 : imageIndex - 1;

  const buttonClassName =
    "h-full px-6 cursor-pointer transition-all ease-in-out hover:scale-110 hover:text-black flex items-center justify-center";

  const currentItem = galleryItems[imageIndex];

  return (
    <form>
      <div className="flex flex-col-reverse gap-4 lg:flex-row">
        {/* Thumbnails */}
        {galleryItems.length > 1 ? (
          <ul className="flex items-center gap-2 overflow-x-auto py-1 lg:w-20 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:py-0">
            {galleryItems.map((item, index) => {
              const isActive = index === imageIndex;
              const isVideo = item.type === 'video' || item.type === 'external_video';
              return (
                <li key={`${item.src}-${index}`} className="relative h-20 w-20 flex-none">
                  <button
                    formAction={() => updateImage(index.toString())}
                    aria-label="Sélectionner l'image"
                    className="h-full w-full cursor-pointer"
                  >
                    <GridTileImage
                      alt={item.altText}
                      src={item.previewImage || item.src}
                      width={80}
                      height={80}
                      active={isActive}
                    />
                  </button>
                  {isVideo && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-dark-900/70">
                        <PlayIcon className="h-3 w-3 text-white" />
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}

        {/* Main display */}
        <div className="relative aspect-square h-full max-h-[550px] w-full overflow-hidden">
          {currentItem && currentItem.type === 'video' && currentItem.videoSrc ? (
            <video
              src={currentItem.videoSrc}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-contain"
              poster={currentItem.previewImage || undefined}
            />
          ) : currentItem && currentItem.type === 'external_video' ? (
            (() => {
              const embedUrl = getEmbedUrl(currentItem.originUrl, currentItem.host);
              return embedUrl ? (
                <iframe
                  src={embedUrl}
                  className="h-full w-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title={currentItem.altText}
                />
              ) : (
                <Image
                  className="h-full w-full object-contain"
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  alt={currentItem.altText}
                  src={currentItem.src}
                />
              );
            })()
          ) : currentItem ? (
            <Image
              className="h-full w-full object-contain transition-transform duration-300 ease-in-out hover:scale-110"
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              alt={currentItem.altText}
              src={currentItem.src}
              priority={true}
            />
          ) : null}

          {galleryItems.length > 1 ? (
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
