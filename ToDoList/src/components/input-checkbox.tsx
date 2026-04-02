import type { VariantProps } from "class-variance-authority";
import { inputCheckboxIconVariants, inputCheckboxVariants, inputCheckBoxWrapperVariants } from "../variants/input-checkbox-variants";
import CheckIcon from "../assets/icons/Check-Regular.svg?react"
import Icon from "./icon";
import Skeleton from "./skeleton";


interface InputCheckboxProps extends VariantProps<typeof inputCheckboxVariants>,
  Omit<React.ComponentProps<"input">, "size" | "disabled"> {
    loading?:boolean;
}

export default function InputCheckbox({
  variant,
  size,
  disabled,
  className,
  loading,
  ...props
}: InputCheckboxProps){
  if (loading){
    return (
      <Skeleton  rounded="sm" className={inputCheckboxVariants({variant:"none", size})} />
    )
  }

  return (
    <label className={inputCheckBoxWrapperVariants({className})}>
      <input
        type="checkbox"
        {...props}
        className={inputCheckboxVariants({variant,size, disabled})}
      />
      <Icon className={inputCheckboxIconVariants({size})}  svg={CheckIcon} />
    </label>
  )
}