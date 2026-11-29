import { cx } from "@/lib/cx";

import css from "./ProductDetails.module.css";

export const ProductDescription = ({ text }: { text: string }) => (
  <section className={cx("card", css.description)}>
    <h2>Mô tả sản phẩm</h2>
    {text.split("\n\n").map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
  </section>
);
