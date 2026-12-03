import { useEffect, useRef, useState } from 'react'

/**
 * Revela o conteúdo com animação quando ele entra na tela.
 * variant: 'up' (padrão) | 'left' | 'right' | 'fade'
 * delay: atraso em ms (use para efeito escalonado/stagger)
 */
export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const classes = `reveal reveal-${variant}${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`

  return (
    <Tag ref={ref} className={classes} style={{ ...style, '--reveal-delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}
