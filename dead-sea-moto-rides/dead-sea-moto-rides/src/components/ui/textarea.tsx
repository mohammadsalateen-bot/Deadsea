
import React from 'react'
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className='', ...props }, ref) => (
    <textarea ref={ref} {...props}
      className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-sky-200 ${className}`} />
  )
)
Textarea.displayName = 'Textarea'
