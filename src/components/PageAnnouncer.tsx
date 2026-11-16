import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const PageAnnouncer = () => {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const page = pathname === "/"
      ? t("navigation.home")
      : pathname.startsWith("/projects/")
        ? t("navigation.projects")
        : pathname.startsWith("/posts/")
          ? t("navigation.posts")
          : pathname === "/projects"
            ? t("navigation.projects")
            : pathname === "/posts"
              ? t("navigation.posts")
              : pathname === "/about"
                ? t("navigation.about")
                : t("notFound.title");

    setAnnouncement("");
    const timeoutId = window.setTimeout(() => {
      setAnnouncement(t("navigation.pageAnnouncement", { page }));
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [pathname, t]);

  return (
    <div aria-live="polite" aria-atomic="true" className="sr-only">
      {announcement}
    </div>
  );
};

export default PageAnnouncer;
