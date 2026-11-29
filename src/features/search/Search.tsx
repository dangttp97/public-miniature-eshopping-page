
import { searchProducts } from "@/api/products";
import type { Product } from "@/entities/Product";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { inputClass } from "@/components/Field/Field";
import { useEffect, useState } from "@koniwa/core";
import type { FormEventHandler } from "@koniwa/core";
import { useNavigate } from "@koniwa/router";

import css from "./Search.module.css";

export const Search = () => {
  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);

  // Gọi API tìm kiếm gợi ý
  useEffect(() => {
    const keyword = searchValue.trim();

    const timer = setTimeout(() => {
      if (keyword.length < 2) {
        setSuggestions([]);
        return;
      }

      searchProducts(keyword)
        .then((products) => {
          setSuggestions(products.slice(0, 5));
        })
        .catch((error) => {
          console.error("Lỗi tìm kiếm:", error);
          setSuggestions([]);
        });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchValue]);

  // Xử lý khi nhấn Enter hoặc nút tìm kiếm
  const handleSearch: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const keyword = searchValue.trim();

    setSuggestions([]);
    navigate(
      keyword ? `/?keyword=${encodeURIComponent(keyword)}` : "/",
    );
  };

  return (
    <form
      className={css.search}
      role="search"
      onSubmit={handleSearch}
    >
      <label htmlFor="keyword" className="visually-hidden">
        Tìm sản phẩm
      </label>

      <input
        id="keyword"
        name="keyword"
        type="search"
        className={inputClass}
        placeholder="Tìm SSD, RAM, VGA…"
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.currentTarget.value);
        }}
      />

      <Button
        iconOnly
        className={css.searchButton}
        aria-label="Tìm kiếm"
      >
        <Icon name="search" />
      </Button>

      {suggestions.length > 0 && (
        <div className={css.suggestions}>
          {suggestions.map((product) => (
            <button
              key={product.id}
              type="button"
              className={css.suggestionItem}
              onClick={() => {
                setSearchValue(product.name);
                setSuggestions([]);

                navigate(
                  `/?keyword=${encodeURIComponent(product.name)}`,
                );
              }}
            >
              {product.name}
            </button>
          ))}
        </div>
      )}
    </form>
  );
};
