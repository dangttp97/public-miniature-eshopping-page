import { searchProducts } from "@/api/products";
import { Button } from "@/components/Button/Button";
import { inputClass } from "@/components/Field/Field";
import { Icon } from "@/components/Icon/Icon";
import { Product } from "@/entities/Product";
import { cx } from "@/lib/cx";
import { formatVnd } from "@/lib/format";
import { AsyncState, useAsync } from "@/lib/useAsync";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { FormEventHandler, useEffect, useState } from "@koniwa/core";
import { Link, useLocation, useNavigate } from "@koniwa/router";

import css from "./SearchBar.module.css";

const MIN_KEYWORD_LENGTH = 1;
const DEBOUNCE_MS = 300;
const PREVIEW_LIMIT = 5;
const toResultsUrl = (keyword: string) =>
  keyword ? `/?keyword=${encodeURIComponent(keyword)}` : "/";

type SearchPreviewProps = {
  productsState: AsyncState<Product[]>;
  keyword: string;
};

const SearchPreview = ({ productsState, keyword }: SearchPreviewProps) => {
  switch (productsState.status) {
    case "error":
      return (
        <p className={css.status}>Chưa tải được gợi ý, nhấn Enter để tìm.</p>
      );
    case "loading":
      return <p className={css.status}>Đang tìm…</p>;
    default:
      break;
  }

  if (!productsState.data.length)
    return <p className={css.status}>Không có sản phẩm khớp.</p>;

  return (
    <>
      <ul className={css.list}>
        {productsState.data.slice(0, PREVIEW_LIMIT).map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`} className={css.item}>
              <img src={product.images[0]} alt="" width="40" height="40" />
              <span className={css.name}>{product.name}</span>
              <span className="price">{formatVnd(product.priceVnd)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link to={toResultsUrl(keyword)} className={css.all}>
        Xem tất cả {productsState.data.length} kết quả
      </Link>
    </>
  );
};

export const SearchBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const keywordInUrl =
    new URLSearchParams(location.search).get("keyword") ?? "";

  const [query, setQuery] = useState<string>(keywordInUrl);
  const [isPreviewOpened, setIsPreviewOpened] = useState<boolean>(false);

  const keyword = useDebouncedValue(query?.trim(), DEBOUNCE_MS);
  const productsState = useAsync(
    () =>
      keyword.length >= MIN_KEYWORD_LENGTH
        ? searchProducts(keyword)
        : Promise.resolve([]),
    [keyword],
  );

  const isPreviewVisible =
    isPreviewOpened && keyword && keyword.length >= MIN_KEYWORD_LENGTH;

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    navigate(toResultsUrl(query.trim()));
  };
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsPreviewOpened(false);
    }
  };
  const handleFocusOut = (e: FocusEvent) => {
    const form = e.currentTarget as HTMLFormElement;

    if (!form.contains(e.relatedTarget as Node | null)) {
      setIsPreviewOpened(true);
    }
  };

  useEffect(() => {
    setQuery(keywordInUrl);
    setIsPreviewOpened(false);
  }, [location.pathname, location.search]);

  return (
    <>
      <form
        className={css.search}
        role="search"
        onKeyDown={handleKeyDown}
        onSubmit={handleSubmit}
        onFocusOut={handleFocusOut}
      >
        <label htmlFor="keyword" className="visually-hidden">
          Tìm sản phẩm
        </label>
        <input
          id="keyword"
          name="keyword"
          type="search"
          className={cx(inputClass, css.searchInput)}
          placeholder="Tìm SSD, RAM, VGA…"
          value={query}
          onInput={(e) => {
            setQuery(e.currentTarget.value);
            setIsPreviewOpened(true);
          }}
        />
        <Button iconOnly className={css.searchButton} aria-label="Tìm kiếm">
          <Icon name="search" />
        </Button>
        {isPreviewVisible && (
          <div
            id="search-preview"
            className={css.preview}
            aria-live="polite"
            onMouseDown={(e) => e.preventDefault()}
          >
            <SearchPreview productsState={productsState} keyword={keyword} />
          </div>
        )}
      </form>
    </>
  );
};
