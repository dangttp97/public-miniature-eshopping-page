import { Button, buttonClass } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { signOut, useUser } from "@/features/auth/user";
import { useCart } from "@/features/cart/cartStore";
import { cx } from "@/lib/cx";
import { type PropsWithChildren } from "@koniwa/core";
import { Link } from "@koniwa/router";

import { SearchBar } from "./components/SearchBar";
import css from "./Layout.module.css";

export const Layout = ({ children }: PropsWithChildren) => {
  const user = useUser();
  const cart = useCart();
  const count = cart.reduce((total, line) => total + line.qty, 0);

  return (
    <>
      <header className={css.header}>
        <div className={cx("container", css.bar)}>
          <Link to="/" className={css.logo}>
            <Icon name="chip" size={28} />
            Miniature eShop
          </Link>

          <SearchBar />

          <nav className={css.nav} aria-label="Tài khoản và giỏ hàng">
            {user ? (
              <>
                <Link
                  to="/orders"
                  className={buttonClass({ variant: "ghost" })}
                >
                  <Icon name="user" />
                  <span>Đơn hàng của {user.name}</span>
                </Link>
                <Button variant="ghost" onClick={signOut}>
                  Đăng xuất
                </Button>
              </>
            ) : (
              <Link to="/login" className={buttonClass({ variant: "ghost" })}>
                <Icon name="user" />
                Đăng nhập
              </Link>
            )}
            <Link
              to="/cart"
              className={buttonClass(
                { variant: "ghost", iconOnly: true },
                css.cartLink,
              )}
              aria-label={`Giỏ hàng, ${count} sản phẩm`}
            >
              <Icon name="cart" size={24} />
              {count > 0 && <span className={css.count}>{count}</span>}
            </Link>
          </nav>
        </div>
      </header>

      <main className="container">{children}</main>
    </>
  );
};
