/*
  O type para importar VariantProps é usado para indicar ao typescript,
  que esse import não será usado no bundle final, após transpilar a aplicação
  para Javascript, ou seja, com a aplicação rodando em produção, aquele
  import sem o type seria desnecessário, uma vez que no bundle final não
  existem interfaces, mas quando coloco o type, falo ao compilador que é um
  definição de tipos e que ele pode apagar aquela linha ao compilar. O Javascript não compila interfaces.
*/

import { tv, type VariantProps } from "tailwind-variants";
import Icon from "./icon";
import CheckIcon from "../assets/icons/check.svg?react"

export const inputCheckboxWrapperVariants = tv({
  base: `inline-flex items-center justify-center relative group`,
  variants: {
    disabled: {
      true: 'pointer-events-none opacity-80'
    }
  }
});

export const inputCheckboxVariants = tv({
  base: `appearance-none peer flex items-center justify-center
  cursor-pointer transition overlfow-hidden`,
  variants: {
    variant: {
      default: `
        border-2 border-solid
        border-border-primary hover:border-border-active
        checked:border-accent-brand checked:bg-accent-brand
        group-hover:checked:border-accent-brand-light
        group-hover:checked:bg-accent-brand-light
      `
    },
    size: {
      sm: "w-3 h-3 rounded-sm",
      md: "w-5 h-5 rounded-sm"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "md",
    disabled: false
  }
});

export const inputCheckboxIconVariants = tv({
  base: `
    absolute top-1/2 -translate-y-1/2
    hidden peer-checked:block fill-white
    cursor-pointer
  `,
  variants: {
    size: {
      sm: "w-3 h-3 left-px",
      md: "w-4 h-4 left-0.5"
    }
  },
  defaultVariants: {
    size: "md"
  }
})

interface InputCheckboxProps extends VariantProps<typeof inputCheckboxVariants>,
  Omit<React.ComponentProps<"input">, "size">{
}


export default function InputCheckbox({
  variant,
  size,
  disabled,
  className,
  ...props
}: InputCheckboxProps){
  return (
    <label className={inputCheckboxWrapperVariants({className, disabled})}>
      <input
        type="checkbox"
        className={inputCheckboxVariants({variant, size})}
        {...props}
      />
      <Icon svg={CheckIcon} className={inputCheckboxIconVariants({size})} />
    </label>
  )
}

