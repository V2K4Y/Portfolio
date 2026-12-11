import { useEffect, useState } from "react";
import { sectionIds } from "../data/profile";

export function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const visible = new Map<string, number>();

    const pick = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 72;
      if (nearBottom) {
        setActive(sectionIds[sectionIds.length - 1] ?? "");
        return;
      }

      let best = "";
      let bestRatio = -1;
      for (const [id, ratio] of visible) {
        if (ratio >= bestRatio) {
          best = id;
          bestRatio = ratio;
        }
      }
      if (best) setActive(best);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        pick();
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0.05, 0.15, 0.3, 0.55, 0.8],
      },
    );

    for (const element of elements) observer.observe(element);
    window.addEventListener("scroll", pick, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pick);
    };
  }, []);

  return active;
}
