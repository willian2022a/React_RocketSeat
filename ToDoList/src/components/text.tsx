import React from "react"
import { type VariantProps } from "class-variance-authority"
import { textVariants } from "../variants/text-variants"

interface TextProps extends VariantProps<typeof textVariants>{
  as?: keyof React.JSX.IntrinsicElements, //mapeia as tags html para o seu tipo react correspondente
  className?: string,
  children?: React.ReactNode //ReactNode é um resumo de vários tipos para um elemento.
}


export default function Text({ as = "span", variant, className, children, ...props }: TextProps){
  return React.createElement(
    as,
    {
      className: textVariants({variant,className}),
      ...props
    },
    children
  )
}