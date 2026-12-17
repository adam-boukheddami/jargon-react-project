import { Link, type LinkProps } from 'react-router'
import { buttonClassName, type ButtonStyleProps } from './buttonClassName'

export interface LinkButtonProps extends Omit<LinkProps, 'className' | 'style'>, ButtonStyleProps {}

export default function LinkButton({ variant, size, ...props }: LinkButtonProps) {
  return <Link className={buttonClassName({ variant, size })} {...props} />
}
