import { cn } from '../../lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'

/**
 * Clases de botón según DESIGN_SPEC §7.5 (3 niveles; ámbar solo en primary).
 * Aplicable a <button> o <a>. Touch target: 48px (h-12).
 */
export function buttonClasses(variant: ButtonVariant = 'primary', className?: string) {
  return cn(
    'inline-flex h-12 items-center justify-center gap-2 rounded-pill px-6 text-body font-semibold transition-colors',
    variant === 'primary' && 'bg-accent text-accent-foreground hover:bg-accent-hover',
    variant === 'secondary' && 'border border-brand text-brand hover:bg-brand/10',
    variant === 'tertiary' &&
      'h-auto px-2 py-1 font-medium text-link underline-offset-4 hover:text-link-hover hover:underline',
    className,
  )
}
