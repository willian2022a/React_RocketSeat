import React from 'react';
import { type VariantProps } from "class-variance-authority"; //biblioteca/ferramenta que auxilia na gestão de estilos, de forma segurae uniforme
import { iconVariants } from '../variants/icon-variants';

interface IconProps
  extends React.ComponentProps<"svg">,
  VariantProps<typeof iconVariants>{ //ao adicionar o  VariantProps<typeof iconVariants> eu faço com que minha interface herde as propriedades da constante
    svg: React.FC<React.ComponentProps<"svg">>; //a propriedade svg vai ser um componente funcional de svg
}

export default function Icon({ svg: SvgComponent, animate, className, ...props}: IconProps){
  return <SvgComponent className={iconVariants({ animate, className })} {...props} />;
}

/*
  Dúvida perguntada e respondida pelo chatgpt:
  { svg: SvgComponent, ...props} é o objeto completo do tipo IconProps. E svg do objeto é apenas
  a desestruturação de uma das propriedades do objeto. ...props é o restante das propriedades
  herdadas ao fazer React.ComponentProps<"svg">, pois dentro do componente svg do html padrão tem width, className...
  Ao herdar, herdamos todas as propriedades para dentro da interface IconProps e adicionamos mais uma propriedade que é
  a propriedade "svg", pois no html normal não existe a propriedade svg, existe a tag svg, criamos essa propriedade que
  poderia ter outro nome, mas por questão de semântica, ficou denominada como svg.
  Essa propriedade é um Componente Funcional (FC) da tag svg React.FC<React.ComponentProps<"svg">>, ou seja,
  pego uma tag svg, encapsulo ela para que se torne um componente, assim criando um componente daquela tag.
*/

/*
  o que acontece com o className passado como parametro, já que na const iconVariants não tem nada?

  //export default function Icon({ svg: SvgComponent, animate, className, ...props}: IconProps){
  //return <SvgComponent className={iconVariants({ animate, className })} {...props} />;
  //}


  Mesmo que você não tenha declarado uma chave chamada className dentro do seu objeto de variants, o CVA (e também o Tailwind Variants) trata a propriedade className como um parâmetro especial.

  Aqui está o que acontece detalhadamente:

  1. O Parâmetro Especial
  As bibliotecas de variantes são programadas para aceitar uma string extra além das variantes que você criou. Quando você passa o className para a função iconVariants, ela não procura uma variante chamada "className". Em vez disso, ela:

  Gera a string de classes base.

  Adiciona as classes da variante selecionada (ex: animate).

  Concatena (soma) a string do seu className personalizado ao final de tudo.

  2. O Fluxo da String
  Imagine que seu iconVariants seja assim:

  TypeScript
  const iconVariants = cva("w-5 h-5", {
    variants: {
      animate: { true: "animate-spin" }
    }
  })
  Se você chamar no componente: <Icon animate={true} className="text-red-500" />

  A função fará internamente: "w-5 h-5" (base) + "animate-spin" (variante) + "text-red-500" (seu parâmetro) Resultado final: "w-5 h-5 animate-spin text-red-500"

  3. Por que passar o className para a função e não direto na tag?
  Você poderia fazer isso: return <SvgComponent className={${iconVariants({ animate })} ${className}} />

  Mas passar para dentro da função é melhor por dois motivos:

  Limpeza: Evita que você tenha que lidar com espaços vazios ou strings undefined manualmente.

  Segurança: O CVA garante que, se o className vier vazio, ele não adicione um "undefined" perdido na sua lista de classes do HTML.

*/