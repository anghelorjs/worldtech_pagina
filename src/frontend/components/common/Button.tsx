import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type Shared = { variant?: 'primary' | 'secondary'; className?: string };
type ButtonProps = Shared & (
  | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: never })
);

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const classes = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} ${className}`;
  if ('href' in props && typeof props.href === 'string') {
    const { children = 'Hablemos de tu proyecto', ...anchorProps } = props;
    return <a {...anchorProps} className={classes} rel={anchorProps.target === '_blank' ? 'noopener noreferrer' : anchorProps.rel}>{children}</a>;
  }
  const { children = 'Hablemos de tu proyecto', type = 'button', ...buttonProps } = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button {...buttonProps} type={type} className={classes}>{children}</button>;
}
