"use client";
import { useRef } from "react";
import ImageGallery from "react-image-gallery";
import Image from "next/image";
import "react-image-gallery/styles/image-gallery.css";
import type { GalleryItem, ImageGalleryRef } from "react-image-gallery";

export default function ProductGallery({
  imageCover,
  productImages,
  alt,
}: {
  imageCover: string | undefined;
  productImages: string[] | undefined;
  alt: string;
}) {
  const images: GalleryItem[] = [
    ...(imageCover
      ? [
          {
            original: imageCover,
            thumbnail: imageCover,
            originalAlt: alt,
            thumbnailAlt: `${alt} thumbnail`,
          },
        ]
      : []),

    ...(productImages?.map((image) => ({
      original: image,
      thumbnail: image,
      originalAlt: alt,
      thumbnailAlt: `${alt} thumbnail`,
    })) ?? []),
  ];

  const galleryRef = useRef<ImageGalleryRef>(null);

  return (
    <div className="border-2 border-gray-200 p-4 rounded-xl">
      <ImageGallery
        ref={galleryRef}
        items={images}
        showPlayButton={false}
        showNav={false}
        showFullscreenButton={false}
        renderItem={(item) => (
          <div className="relative aspect-square w-full">
            <Image
              src={item.original}
              alt={item.originalAlt ?? alt}
              fill
              sizes="(min-width: 1280px) 40vw, (min-width: 1024px) 34vw, calc(100vw - 32px)"
              loading={item === images[0] ? "eager" : "lazy"}
              className="image-gallery-image object-contain"
            />
          </div>
        )}
        renderThumbInner={(item) => (
          <Image
            src={item.thumbnail ?? item.original}
            alt={item.thumbnailAlt ?? ""}
            width={96}
            height={96}
            sizes="(max-width: 768px) 80px, 96px"
            className="image-gallery-thumbnail-image"
          />
        )}
      />
    </div>
  );
}
