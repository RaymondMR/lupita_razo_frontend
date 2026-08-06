import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface AccordionItem {
  question: string
  answer: string
}

/**
 * Acordeón accesible (DESIGN_SPEC §10): un item abierto a la vez,
 * aria-expanded/aria-controls, teclado nativo de <button>, transición
 * 150–200 ms vía grid-rows.
 */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div className="divide-y divide-border rounded-card border border-border bg-bg-card shadow-card">
      {items.map((item, i) => {
        const open = openIndex === i
        const buttonId = `${baseId}-btn-${i}`
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-body font-semibold text-text-primary transition-colors hover:bg-bg-subtle"
              >
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'h-5 w-5 shrink-0 text-teal transition-transform duration-200',
                    open && 'rotate-180',
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows] duration-200',
                open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-body text-text-body">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
