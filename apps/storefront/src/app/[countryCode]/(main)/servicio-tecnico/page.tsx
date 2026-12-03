import { Metadata } from "next"

import { SERVICES, STEPS } from "@lib/service-catalog"
import BookingForm from "@modules/service/components/booking-form"

export const metadata: Metadata = {
  title: "Servicio técnico",
  description: "Agenda el servicio técnico de tu computador, notebook, celular o tablet.",
  // PROTOTIPO: no debe indexarse hasta tener precios, condiciones y pago reales.
  robots: { index: false, follow: false },
}

const card = "rounded-lg border border-ui-border-base bg-ui-bg-component p-5"

export default function ServicioTecnicoPage() {
  return (
    <div className="content-container py-10 flex flex-col gap-12">
      <header className="flex flex-col gap-3 max-w-2xl">
        <p className="rounded-md border border-dashed border-neon-magenta px-3 py-2 text-small-regular">
          Vista previa interna. Todavía no se puede agendar ni pagar.
        </p>
        <h1 className="font-display text-4xl font-bold uppercase tracking-wide text-ui-fg-base">Servicio técnico</h1>
        <p className="text-ui-fg-subtle">Computadores, notebooks, celulares y tablets. Agenda en línea y aprueba el presupuesto antes de reparar.</p>
      </header>

      <section aria-labelledby="servicios" className="flex flex-col gap-4">
        <h2 id="servicios" className="font-display text-2xl font-semibold uppercase text-ui-fg-base">
          Servicios
        </h2>
        <ul className="grid gap-4 small:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.id} className={card}>
              <h3 className="font-display text-lg font-semibold uppercase text-ui-fg-base">{service.name}</h3>
              <p className="mt-2 text-small-regular text-ui-fg-subtle">{service.detail}</p>
              <p className="mt-3 text-small-regular text-ui-fg-muted">Precio por definir</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="como" className="flex flex-col gap-4">
        <h2 id="como" className="font-display text-2xl font-semibold uppercase text-ui-fg-base">
          Cómo funciona
        </h2>
        <ol className="grid gap-4 small:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className={card}>
              <span className="font-display text-2xl font-bold text-neon-magenta">{index + 1}</span>
              <h3 className="mt-1 font-semibold text-ui-fg-base">{step.title}</h3>
              <p className="mt-1 text-small-regular text-ui-fg-subtle">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="agendar" className="flex flex-col gap-4 max-w-3xl">
        <h2 id="agendar" className="font-display text-2xl font-semibold uppercase text-ui-fg-base">
          Agenda tu hora
        </h2>
        <BookingForm />
      </section>
    </div>
  )
}
