import type { VariantProps } from "class-variance-authority";
import Icon from "./icon"
import { buttonIconVariants, buttonTextVariants, buttonVariants } from "../variants/button-variants";
import Text from './text';
import SpinnerIcon from "../assets/icons/Spinner.svg?react";

interface ButtonProps extends Omit<React.ComponentProps<"button">, "size" | "disabled">,
  VariantProps<typeof buttonVariants> {
  /*
    aqui eu estou usando o tipo do componente Icon, e o tipo do componente
    Icon é IconProps, mas estou importando apenas a propriedade svg da interface
    IconProps.
  */
  icon?: React.ComponentProps<typeof Icon>["svg"];
  handling?:boolean;
}


export default function Button({
  variant,
  size,
  disabled,
  className,
  children,
  handling,
  icon: IconComponent,
  ...props
}: ButtonProps){
  return (
    <button className={buttonVariants({
      variant,
      size,
      disabled,
      handling,
      className
    })} {...props}>
      { IconComponent &&
        <Icon
          svg={handling ? SpinnerIcon : IconComponent}
          animate={handling}
          className={buttonIconVariants({variant, size})}
        />
      }
      <Text variant="body-md-bold" className={buttonTextVariants({variant})}>
        {children}
      </Text>
    </button>
  )
}