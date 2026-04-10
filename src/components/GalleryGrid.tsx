import Image from 'next/image'
import { blurDataURL } from '@/lib/image'
import type { GalleryImage } from '@/data/content'

interface GalleryGridProps {
  images: GalleryImage[]
}

// Each image gets a fixed grid slot with a specific col-span class.
// Pattern (3-col grid):
//   slot 0 → col-span-2, taller  (featured wide)
//   slot 1 → col-span-1, taller  (portrait)
//   slot 2 → col-span-1          (square)
//   slot 3 → col-span-1          (square)
//   slot 4 → col-span-1          (square)
//   slot 5 → col-span-3          (panoramic)
const SLOT_CLASSES: { cols: string; height: string }[] = [
  { cols: 'md:col-span-2', height: 'h-64 md:h-[480px]' },
  { cols: 'md:col-span-1', height: 'h-64 md:h-[480px]' },
  { cols: 'md:col-span-1', height: 'h-52 md:h-[340px]' },
  { cols: 'md:col-span-1', height: 'h-52 md:h-[340px]' },
  { cols: 'md:col-span-1', height: 'h-52 md:h-[340px]' },
  { cols: 'md:col-span-3', height: 'h-56 md:h-[400px]' },
]

function GalleryItem({ image, slot }: { image: GalleryImage; slot: typeof SLOT_CLASSES[number] }) {
  return (
    <div
      className={`relative overflow-hidden group ${slot.cols} ${slot.height}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={
          slot.cols.includes('col-span-3')
            ? '(max-width: 768px) 100vw, 90vw'
            : slot.cols.includes('col-span-2')
            ? '(max-width: 768px) 100vw, 60vw'
            : '(max-width: 768px) 100vw, 30vw'
        }
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        placeholder="blur"
        blurDataURL={blurDataURL}
      />

      {/* Caption overlay — appears on hover */}
      {(image.caption || image.location) && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-near-black/60 to-transparent translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400"
        >
          <p className="text-white/95 text-sm font-light leading-snug">
            {image.caption}
            {image.location && (
              <span className="text-white/60"> · {image.location}</span>
            )}
          </p>
        </div>
      )}
    </div>
  )
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
      {images.map((image, i) => {
        const slot = SLOT_CLASSES[i % SLOT_CLASSES.length]
        return <GalleryItem key={image.id} image={image} slot={slot} />
      })}
    </div>
  )
}
