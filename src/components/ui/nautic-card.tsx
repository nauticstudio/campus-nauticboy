import * as React from 'react'
import { cn } from '@/lib/utils'

export type NauticCardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** superficie elevada (capa 2) */
  elevated?: boolean
}

/**
 * Card base NAUTIC v4 — superficie sólida de ventana, hairline de 1px y
 * highlight interior. NO glassmorphism, NO glow, NO blur: en el sistema el
 * cristal está reservado a lo que flota sobre el contenido.
 */
export const NauticCard = React.forwardRef<HTMLDivElement, NauticCardProps>(
  ({ className, elevated = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        elevated ? 'bg-[var(--surface-elevated)]' : 'bg-[var(--surface)]',
        'border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--highlight),var(--shadow-lift)]',
        'transition-colors duration-150',
        className,
      )}
      {...props}
    />
  ),
)
NauticCard.displayName = 'NauticCard'

/**
 * Card interactiva con hover: 1px de lift + borde que respira. NO salta, NO brilla.
 */
export const NauticCardHover = React.forwardRef<HTMLDivElement, NauticCardProps>(
  ({ className, ...props }, ref) => (
    <NauticCard
      ref={ref}
      className={cn(
        'hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-pop)]',
        'hover:-translate-y-px transition-[border-color,box-shadow,transform] duration-150',
        className,
      )}
      {...props}
    />
  ),
)
NauticCardHover.displayName = 'NauticCardHover'
