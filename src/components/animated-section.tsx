import type { ReactNode } from 'react'

type AnimatedSectionProps = {
  children: ReactNode
  className?: string
  delay?: number
  direction?: string
}

/**
 * Section wrapper. It used to start invisible and fade in after the scripts loaded,
 * which left phone visitors looking at a blank page for seconds. Content now shows at once.
 */
export function AnimatedSection({ children, className }: AnimatedSectionProps) {
  return <div className={className}>{children}</div>
}
