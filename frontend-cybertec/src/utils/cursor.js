// Guarda a posição do cursor dentro do elemento em --spot-x/--spot-y,
// usadas pelos brilhos que seguem o mouse nos cartões.
export const acompanharCursor = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
};
