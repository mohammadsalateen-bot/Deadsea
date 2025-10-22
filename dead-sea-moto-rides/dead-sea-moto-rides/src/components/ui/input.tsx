
import React from 'react'
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className='', ...props }, ref) => (
    <input ref={ref} {...props}
      className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-sky-200 ${className}`} />
  )
)
Input.displayName = 'Input'
