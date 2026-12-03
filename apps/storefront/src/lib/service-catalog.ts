// PROTOTIPO: servicios de ejemplo sin precios. Los nombres, precios, abonos y bloques reales se acuerdan antes de publicar
// y despues vendran del backend (modulo `service`).

export const EQUIPMENT = ["Notebook", "PC de escritorio", "Celular", "Tablet", "Otro equipo móvil"] as const

export const SERVICES = [
  { id: "diagnostico", name: "Diagnóstico", detail: "Revisión del equipo y presupuesto antes de reparar." },
  { id: "mantencion", name: "Mantención", detail: "Limpieza interna, pasta térmica y revisión de temperaturas." },
  { id: "software", name: "Sistema y software", detail: "Instalación, optimización y eliminación de programas maliciosos." },
  { id: "pantalla", name: "Pantalla y batería", detail: "Cambio de pantalla o batería en celulares, tablets y notebooks." },
  { id: "upgrade", name: "Mejora de componentes", detail: "Más memoria, disco SSD o componentes nuevos." },
] as const

export const TIME_BLOCKS = ["10:00 a 12:00", "12:00 a 14:00", "15:00 a 17:00", "17:00 a 19:00"] as const

export const STEPS = [
  { title: "Agenda", text: "Elige el equipo, el servicio y un bloque horario." },
  { title: "Entrega", text: "Recibimos tu equipo y dejamos registro de su estado." },
  { title: "Presupuesto", text: "Lo apruebas antes de que se repare." },
  { title: "Retiro", text: "Pagas el saldo y retiras tu equipo con garantía." },
]
