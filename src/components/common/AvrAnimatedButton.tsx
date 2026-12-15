import { AvrButton, type AvrButtonProps } from './AvrButton';

export type AvrAnimatedButtonProps = AvrButtonProps;

/**
 * Backward-compatible alias delegating to the global AVR HOMES Pill Button system.
 */
export function AvrAnimatedButton(props: AvrAnimatedButtonProps) {
  return <AvrButton {...props} />;
}
