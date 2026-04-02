
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
){
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function(...args: Parameters<T>):void {
    const later = () => {
      timeout = null;
      func(...args)
    }

    if(timeout !== null){
      clearTimeout(timeout)
    }

    timeout = setTimeout(later,wait)
  }
}

/*
  Parameters<T>: Esse é o "pulo do gato". Ele extrai automaticamente os tipos
  dos argumentos da função func. Se a sua função original recebe (search: string),
  o debounce vai saber que a função retornada também só aceita string.
*/