import { cva } from "class-variance-authority"

export const textVariants = cva(
  "font-sans text-gray-400", //1° parametro: classes que nunca mudam
  { //2° parametro: variantes de acordo com as condições, se é sm, md...
    variants: {
      variant: { //o nome "variant" poderia ser outro nome da minha escolha
        "body-sm-bold":"text-sm leading-5 font-semibold",
        "body-md": "text-base leading-6 font-normal",
        "body-md-bold": "text-base leading-6 font-semibold"
      }
    },
    defaultVariants: { //3° parametro: caso não seja selecionado nenhum variante, cai no default
      variant: "body-md"
    }
  }
)

/*
  Dúvida respondida pela chat:

  veja se meus comentários fazem sentido e me explique melhor a estrutura, dentro de "variants" quais propriedades posso ter, não posso ter, existe mais de um objeto possível dentro da propriedade "variants" ?

  export const textVariants = cva(
    "font-sans text-gray-400", //1° parametro: classes que nunca mudam
    { //2° parametro: variantes de acordo com as condições, se é sm, md...
      variants: {
        variant: {
          "body-sm-bold":"text-sm leading-5 font-semibold",
          "body-md": "text-base leading-6 font-normal",
          "body-md-bold": "text-base leading-6 font-semibold"
        }
      },
      defaultVariants: { //3° parametro: caso não seja selecionado nenhum variante, cai no default
        variant: "body-md"
      }
    }
  )

  Resposta:
  1. O que pode existir dentro de variants?
    Dentro da propriedade variants, você pode ter quantos objetos quiser. Cada objeto vira uma "prop" (propriedade) que seu componente React poderá receber.

    Não existe um nome obrigatório como "variant". Você define o nome que fizer sentido para o design. Por exemplo:

    TypeScript
    variants: {
      size: { // Uma prop para tamanho
        sm: "text-sm",
        lg: "text-lg",
      },
      color: { // Outra prop para cor
        primary: "text-blue-500",
        danger: "text-red-500",
      },
      underlined: { // Uma prop booleana (sim/não)
        true: "underline",
        false: "no-underline",
      }
    }
*/