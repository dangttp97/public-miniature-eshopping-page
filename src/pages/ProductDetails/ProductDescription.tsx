import { cx } from "@/lib/cx";
import css from "./ProductDetails.module.css";

export const ProductDescription = ({ text }: { text: string }) => {
  const paragraphs = text.split("\n\n");

  return (
    <section className={cx("card", css.description)}>
      <h2>Mô tả sản phẩm</h2>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  );
};
