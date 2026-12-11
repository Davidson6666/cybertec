import { useEffect, useRef, useState } from "react";

/**
 * Avisa uma única vez quando o elemento entra na viewport.
 * Uso: const [ref, entrou] = useEntrouNaTela(); <div ref={ref}>…</div>
 */
const useEntrouNaTela = ({ threshold = 0.25, rootMargin = "0px" } = {}) => {
  const ref = useRef(null);
  const [entrou, setEntrou] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntrou(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, entrou];
};

export default useEntrouNaTela;
