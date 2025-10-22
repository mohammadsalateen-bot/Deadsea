
import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default'|'outline', size?: 'sm'|'md'|'lg' }
export const Button: React.FC<Props> = ({ variant='default', size='md', className='', ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-2xl shadow-sm transition active:scale-[.98]'
  const variants = {
    default: 'bg-sky-600 text-white hover:bg-sky-700',
    outline: 'border border-sky-600 text-sky-700 hover:bg-sky-50'
  }[variant]
  const sizes = { sm:'px-3 py-1.5 text-sm', md:'px-4 py-2', lg:'px-5 py-3 text-lg' }[size]
  return <button {...props} className={`${base} ${variants} ${sizes} ${className}`} />
}
