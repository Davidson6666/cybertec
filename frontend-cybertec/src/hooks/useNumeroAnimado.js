import { useEffect, useRef, useState } from "react";

const reduzirMovimento = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Devolve um número que "corre" até `alvo` sempre que ele muda.
 * `inicio` é de onde parte na primeira vez (0 para um count-up de entrada);
 * enquanto `ativo` for false o número fica parado em `inicio`.
 * Com "reduzir animações" ligado, pula direto para o valor final.
 */
const useNumeroAnimado = (
  alvo,
  { ativo = true, duracao = 700, inicio = alvo } = {},
) => {
  const [valor, setValor] = useState(inicio);
  const atual = useRef(inicio);

  useEffect(() => {
    if (!ativo) return;

    const de = atual.current;
    const t0 = performance.now();
    const total = reduzirMovimento() ? 0 : duracao;
    let quadro;

    const passo = (agora) => {
      const progresso = total === 0 ? 1 : Math.min(1, (agora - t0) / total);
      const suave = 1 - Math.pow(1 - progresso, 3);
      atual.current = de + (alvo - de) * suave;
      setValor(atual.current);
      if (progresso < 1) quadro = requestAnimationFrame(passo);
    };

    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [alvo, ativo, duracao]);

  return valor;
};

export default useNumeroAnimado;
