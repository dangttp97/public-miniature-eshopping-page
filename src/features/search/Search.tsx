import { searchProducts } from "@/api/products";
import { Button } from "@/components/Button/Button";
import { inputClass } from "@/components/Field/Field";
import { Icon } from "@/components/Icon/Icon";
import type { Product } from "@/entities/Product";
import { cx } from "@/lib/cx";
import { type FormEventHandler, useEffect, useState } from "@koniwa/core";
import { useLocation, useNavigate } from "@koniwa/router";

import css from "./Search.module.css";

export const Search = () => {
  const navigate = useNavigate();
  const urlKeyword =
    new URLSearchParams(useLocation().search).get("keyword") ?? "";

  const [searchValue, setSearchValue] = useState(urlKeyword);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    setSearchValue(urlKeyword);
    setShowSuggestions(false);
  }, [urlKeyword]);

  // Gọi API tìm kiếm gợi ý
  useEffect(() => {
    if (!showSuggestions) return;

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
  }, [searchValue, showSuggestions]);

  // Xử lý khi nhấn Enter hoặc nút tìm kiếm
  const handleSearch: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const keyword = searchValue.trim();
    setShowSuggestions(false);
    setSuggestions([]);
    navigate(keyword ? `/?keyword=${encodeURIComponent(keyword)}` : "/");
  };

  return (
    <form className={css.search} onSubmit={handleSearch}>
      <input
        id="keyword"
        name="keyword"
        type="search"
        autocomplete="off"
        className={cx(inputClass, css.searchInput)}
        placeholder="Tìm SSD, RAM, VGA, v.v"
        value={searchValue}
        onInput={(e) => {
          setSearchValue(e.currentTarget.value);
          setShowSuggestions(true);
        }}
        onBlur={() => {
          setTimeout(() => setShowSuggestions(false), 150);
        }}
      />

      <Button iconOnly title="Tìm kiếm" className={css.searchButton}>
        <Icon name="search" />
      </Button>

      {showSuggestions && suggestions.length > 0 && (
        <div className={css.suggestions}>
          {suggestions.map((product) => (
            <button
              key={product.id}
              type="button"
              className={css.suggestionItem}
              onMouseDown={(e) => {
                e.preventDefault();
                setShowSuggestions(false);
                setSuggestions([]);
                navigate(`/products/${product.id}`);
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
