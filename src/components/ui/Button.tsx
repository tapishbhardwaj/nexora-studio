import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md'

interface BaseButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type AnchorButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string
  }

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined
  }

export type ButtonProps = AnchorButtonProps | NativeButtonProps

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-ink-on-accent border border-accent hover:bg-accent-hover hover:border-accent-hover',
  outline:
    'bg-transparent text-ink-primary border border-border-strong hover:border-accent hover:text-accent',
  ghost:
    'bg-transparent text-ink-primary border border-transparent hover:text-accent underline underline-offset-[6px] decoration-border-strong hover:decoration-accent px-0',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[0.75rem]',
  md: 'h-12 px-6 text-[0.75rem]',
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props

  const sharedClasses = [
    'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px]',
    'font-mono font-medium uppercase tracking-[0.08em]',
    'transition-[color,background-color,border-color,transform] duration-[220ms] ease-editorial',
    'disabled:opacity-45 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    variant === 'ghost' ? 'h-auto py-1 text-[0.75rem]' : SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (typeof props.href === 'string') {
    const {
      variant: _variant,
      size: _size,
      className: _className,
      children: _children,
      ...anchorProps
    } = props

    return (
      <a className={sharedClasses} {...anchorProps}>
        {children}
      </a>
    )
  }

  const {
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    type = 'button',
    ...buttonProps
  } = props

  return (
    <button type={type} className={sharedClasses} {...buttonProps}>
      {children}
    </button>
  )
}
