"use client"

import { FormEvent, useState } from "react"

import { EQUIPMENT, SERVICES, TIME_BLOCKS } from "@lib/service-catalog"

const field =
  "w-full rounded-md border border-ui-border-strong bg-ui-bg-field px-3 py-2.5 text-ui-fg-base outline-none focus:border-neon-magenta"
const label = "flex flex-col gap-1.5 text-small-regular text-ui-fg-subtle"

// PROTOTIPO: no envia datos ni cobra. Sirve para revisar el recorrido con el proveedor del servicio.
export default function BookingForm() {
  const [sent, setSent] = useState(false)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <form onSubmit={submit} onChange={() => setSent(false)} className="grid gap-4 small:grid-cols-2">
      <label className={label}>
        Equipo
        <select className={field} name="equipment" required defaultValue="">
          <option value="" disabled>
            Elige un equipo
          </option>
          {EQUIPMENT.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Servicio
        <select className={field} name="service" required defaultValue="">
          <option value="" disabled>
            Elige un servicio
          </option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        Fecha
        <input className={field} type="date" name="date" required />
      </label>
      <label className={label}>
        Bloque horario
        <select className={field} name="block" required defaultValue="">
          <option value="" disabled>
            Elige un bloque
          </option>
          {TIME_BLOCKS.map((block) => (
            <option key={block}>{block}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Nombre
        <input className={field} name="name" autoComplete="name" required />
      </label>
      <label className={label}>
        Teléfono
        <input className={field} type="tel" name="phone" autoComplete="tel" required />
      </label>
      <label className={`${label} small:col-span-2`}>
        Correo
        <input className={field} type="email" name="email" autoComplete="email" required />
      </label>
      <label className={`${label} small:col-span-2`}>
        ¿Qué le pasa a tu equipo?
        <textarea className={field} name="issue" rows={4} maxLength={1000} required />
        <span className="text-xsmall-regular">No escribas claves ni contraseñas.</span>
      </label>
      <label className="flex items-start gap-2 text-small-regular text-ui-fg-subtle small:col-span-2">
        <input type="checkbox" name="terms" required className="mt-1" />
        Acepto las condiciones del servicio técnico (por publicar).
      </label>
      <div className="small:col-span-2 flex flex-col gap-3">
        <button
          type="submit"
          className="w-full small:w-auto small:self-start rounded-md bg-vio-600 px-6 py-3 font-display font-semibold uppercase tracking-wider text-white hover:bg-vio-500"
        >
          Continuar al pago
        </button>
        {sent && (
          <p role="status" className="rounded-md border border-ui-border-strong px-4 py-3 text-small-regular text-ui-fg-base">
            Esto es un prototipo: no se reservó ningún horario ni se hizo ningún cobro.
          </p>
        )}
      </div>
    </form>
  )
}
