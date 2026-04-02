import type { VariantProps } from "class-variance-authority";
import { cardVariants } from "../variants/card-variants";
import React from "react";


interface CardProps extends VariantProps<typeof cardVariants>,
  React.ComponentProps<"div"> {
    as?: keyof React.JSX.IntrinsicElements
}

export default function Card({
  as = "div",
  size,
  children,
  className,
  ...props
}: CardProps){
  return React.createElement(
    as,
    {
      className: cardVariants({size,className}),
      ...props
    },
    children
  )
}

/*
  Sim, você está herdando todas as propriedades nativas de uma div HTML.
  Isso significa que o seu componente <Card /> agora aceita automaticamente:

  onClick, onMouseEnter, id, style, className, aria-label, etc.

  Sem isso, se você tentasse usar um onClick no seu componente, o TypeScript reclamaria que a propriedade não existe na sua interface.


  3. O que significa as?: keyof React.JSX.IntrinsicElements?
  Isso é o que chamamos de Polimorfismo. Essa linha permite que o usuário do seu componente decida qual tag HTML o "Card" deve ser no DOM, mantendo a tipagem segura.

  React.JSX.IntrinsicElements: É um listão gigante de todas as tags HTML válidas (div, section, article, span, form, etc.).

  keyof: Transforma essa lista em um tipo que só aceita os nomes dessas tags como string.
*/