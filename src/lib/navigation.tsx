import { type ComponentProps, useEffect } from "@koniwa/core";
import { useNavigate } from "@koniwa/router";

// đánh dấu trang đầu để nút Back không đá ra khỏi site
const isLandingEntry = () => history.state?.landing === true;

export const markLandingEntry = () => history.replaceState({ landing: true }, "");

export const useReplace = () => {
  const navigate = useNavigate();
  return (to: string) => {
    const wasLanding = isLandingEntry();
    navigate(to, { replace: true });
    if (wasLanding) markLandingEntry();
  };
};

export const useBack = () => {
  const navigate = useNavigate();
  const replace = useReplace();
  return (fallback = "/") => {
    if (isLandingEntry()) replace(fallback);
    else navigate(-1);
  };
};

export const ReplaceLink = ({ to, children, ...attributes }: ComponentProps<"a"> & { to: string }) => {
  const replace = useReplace();
  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    replace(to);
  };
  return (
    <a {...attributes} href={to} onClick={handleClick}>
      {children}
    </a>
  );
};

export const Redirect = ({ to, replace = false }: { to: string; replace?: boolean }) => {
  const navigate = useNavigate();
  const replaceTo = useReplace();
  useEffect(() => {
    if (replace) replaceTo(to);
    else navigate(to);
  }, [to]);
  return null;
};
