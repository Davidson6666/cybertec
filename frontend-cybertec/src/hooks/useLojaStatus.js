import { useEffect, useState } from "react";

// Horários em minutos desde 00:00, iguais aos exibidos no site (SITE.hours).
const SEMANA = [
  [8 * 60 + 30, 12 * 60],
  [13 * 60 + 30, 18 * 60],
];
const SABADO = [[8 * 60 + 30, 12 * 60 + 30]];
const AVISO_FECHAMENTO = 30;

const agoraEmCampoMourao = () => {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => partes.find((p) => p.type === type)?.value;
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    dia: dias[get("weekday")],
    minutos: Number(get("hour")) * 60 + Number(get("minute")),
  };
};

export const calcularStatus = () => {
  const { dia, minutos } = agoraEmCampoMourao();

  if (dia === 0) return { estado: "fechado", texto: "Estamos fechados" };

  const turnos = dia === 6 ? SABADO : SEMANA;
  const turno = turnos.find(([abre, fecha]) => minutos >= abre && minutos < fecha);

  if (turno) {
    return turno[1] - minutos <= AVISO_FECHAMENTO
      ? { estado: "fechando", texto: "Fechamos em breve" }
      : { estado: "aberto", texto: "Estamos abertos" };
  }

  if (dia !== 6 && minutos >= SEMANA[0][1] && minutos < SEMANA[1][0]) {
    return { estado: "almoco", texto: "Fechados para o almoço" };
  }

  return { estado: "fechado", texto: "Estamos fechados" };
};

export const useLojaStatus = () => {
  const [status, setStatus] = useState(calcularStatus);

  useEffect(() => {
    const id = setInterval(() => setStatus(calcularStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  return status;
};
