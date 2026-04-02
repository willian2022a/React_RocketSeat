import  { type VariantProps } from "class-variance-authority";
import Icon from "./icon";
import { buttonIconButtonVariants, buttonIconIconVariants } from "../variants/button-icon-variants";
import Skeleton from "./skeleton";
import SpinnerIcon from "../assets/icons/Spinner.svg?react"

interface  ButtonIconProps
  extends VariantProps<typeof buttonIconButtonVariants>,
  Omit<React.ComponentProps<"button">, "size" | "disabled"> {
  icon: React.ComponentProps<typeof Icon>["svg"],
  disabled?:boolean,
  loading?:boolean,
  handling?:boolean;
}

export default function ButtonIcon({
  variant,
  size,
  disabled,
  className,
  icon,
  loading,
  handling,
  ...props
}: ButtonIconProps){
  if(loading){
    return (
      <Skeleton
        rounded="sm"
        className={buttonIconButtonVariants({
          variant:"none",
          size,
          className
        })}
      />
    )
  }

  console.log("handling: ",handling)

  return (
    <button
      className={buttonIconButtonVariants({
        variant,
        size,
        disabled,
        className,
        handling
      })}
      {...props}>
      <Icon
        svg={handling ? SpinnerIcon : icon}
        animate={handling}
        className={buttonIconIconVariants({variant,size})}
      />
    </button>
  )
}