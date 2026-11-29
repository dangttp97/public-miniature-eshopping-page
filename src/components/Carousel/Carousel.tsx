import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { cx } from "@/lib/cx";
import { useRef, useState } from "@koniwa/core";

import css from "./Carousel.module.css";

const SWIPE_DISTANCE = 40;

type CarouselProps = {
  images: string[];
  alt: string;
  className?: string;
};

export const Carousel = ({ images, alt, className }: CarouselProps) => {
  const [index, setIndex] = useState(0);
  const swipeStartX = useRef<number | null>(null);
  const count = images.length;
  const hasMany = count > 1;

  const move = (step: number) => setIndex((current) => (current + step + count) % count);
  const showPrevious = () => move(-1);
  const showNext = () => move(1);

  const handlePointerDown = (e: PointerEvent) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent) => {
    if (swipeStartX.current === null) return;
    const distance = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(distance) < SWIPE_DISTANCE) return;
    if (distance < 0) showNext();
    else showPrevious();
  };

  return (
    <section className={cx(css.carousel, className)}>
      <div
        className={css.viewport}
        onPointerDown={hasMany ? handlePointerDown : undefined}
        onPointerUp={hasMany ? handlePointerUp : undefined}
      >
        <img
          className={css.image}
          src={images[index]}
          alt={hasMany ? `${alt} (${index + 1}/${count})` : alt}
          width="600"
          height="600"
          draggable={false}
        />

        {hasMany && (
          <>
            <Button
              variant="outline"
              iconOnly
              title="Ảnh trước"
              className={cx(css.arrow, css.previous)}
              onClick={showPrevious}
            >
              <Icon name="chevronLeft" />
            </Button>
            <Button
              variant="outline"
              iconOnly
              title="Ảnh sau"
              className={cx(css.arrow, css.next)}
              onClick={showNext}
            >
              <Icon name="chevronRight" />
            </Button>
            <span className={css.counter}>
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {hasMany && (
        <div className={css.thumbnails}>
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={cx(css.thumbnail, i === index && css.active)}
              onClick={() => setIndex(i)}
            >
              <img src={src} alt={`Ảnh ${i + 1}`} width="72" height="72" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
