import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type AvrButtonVariant = 'primary' | 'secondary' | 'gold';
export type AvrButtonSize = 'default' | 'compact';

interface SharedAvrButtonProps {
  children: ReactNode;
  variant?: AvrButtonVariant;
  size?: AvrButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  className?: string;
  wrapperClassName?: string;
}

type NativeButtonProps = SharedAvrButtonProps & {
  as?: 'button';
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

type AnchorButtonProps = SharedAvrButtonProps & {
  as: 'a';
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'>;

type RouterLinkButtonProps = SharedAvrButtonProps & {
  as: 'link';
  to: LinkProps['to'];
} & Omit<LinkProps, 'className' | 'children' | 'to'>;

type VisualSpanButtonProps = SharedAvrButtonProps & {
  as: 'span';
} & Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children'>;

export type AvrButtonProps =
  | NativeButtonProps
  | AnchorButtonProps
  | RouterLinkButtonProps
  | VisualSpanButtonProps;

/**
 * Global AVR HOMES Pill Button component.
 * Supports primary (Terracotta) and secondary (Warm Ivory) variants with
 * glossy glass-highlight sweep, animated conic-gradient border reflection,
 * soft shadow lift, keyboard focus outline, loading, and disabled states.
 */
export function AvrButton(props: AvrButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'default',
    fullWidth = false,
    loading = false,
    className = '',
    wrapperClassName = '',
  } = props;

  const wrapClasses = [
    'avr-button-wrap',
    fullWidth ? 'avr-button-wrap-full' : '',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const variantClass =
    variant === 'gold'
      ? 'avr-button-gold'
      : variant === 'primary'
        ? 'avr-button-primary'
        : 'avr-button-secondary';

  const buttonClasses = [
    'avr-button',
    variantClass,
    size === 'compact' ? 'avr-button-compact' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  let element: ReactNode;

  if (props.as === 'a') {
    const {
      as: _as,
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      loading: _loading,
      className: _className,
      wrapperClassName: _wrapperClassName,
      children: _children,
      ...anchorProps
    } = props;

    element = (
      <a
        className={buttonClasses}
        aria-busy={loading || undefined}
        {...anchorProps}
      >
        <span>{children}</span>
      </a>
    );
  } else if (props.as === 'link') {
    const {
      as: _as,
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      loading: _loading,
      className: _className,
      wrapperClassName: _wrapperClassName,
      children: _children,
      ...linkProps
    } = props;

    element = (
      <Link
        className={buttonClasses}
        aria-busy={loading || undefined}
        {...linkProps}
      >
        <span>{children}</span>
      </Link>
    );
  } else if (props.as === 'span') {
    const {
      as: _as,
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      loading: _loading,
      className: _className,
      wrapperClassName: _wrapperClassName,
      children: _children,
      ...spanProps
    } = props;

    element = (
      <span className={buttonClasses} {...spanProps}>
        <span>{children}</span>
      </span>
    );
  } else {
    const {
      as: _as,
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      loading: _loading,
      className: _className,
      wrapperClassName: _wrapperClassName,
      children: _children,
      type = 'button',
      disabled,
      ...buttonProps
    } = props;

    element = (
      <button
        type={type}
        className={buttonClasses}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...buttonProps}
      >
        <span>{children}</span>
      </button>
    );
  }

  return (
    <div className={wrapClasses}>
      {element}
      <div className="avr-button-shadow" aria-hidden="true" />
    </div>
  );
}
