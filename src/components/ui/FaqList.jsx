import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'

export default function FaqList({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="border-t border-stone">
      {items.map((item, index) => {
        const expanded = open === index
        return (
          <div key={item.question} className="border-b border-stone">
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span className="font-display text-2xl leading-tight md:text-3xl">{item.question}</span>
                {expanded ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
              </button>
            </h3>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-smoke md:text-base">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
