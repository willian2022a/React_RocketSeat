import React from "react";
import useUser from "../hooks/user-user"

export default function UserInfo(){
  const { user, userRequestStatus, getUser } = useUser();

  React.useEffect(() => {
    getUser("gus");
  }, [getUser])

  /*
  1. Por que passar getUser como dependência:
    O useEffect deve declarar todas as dependências externas. Sem ela,
    o efeito corre o risco de executar com uma versão obsoleta (stale closure)
    da função caso esta dependa de estados internos.

  2. Por que usar useCallback:
    Sem useCallback, a função getUser é recriada em todo render (nova referência).
    Como o useEffect observa essa função, a mudança na referência dispararia
    o efeito desnecessariamente. O useCallback garante a estabilidade
    referencial, permitindo que o efeito execute apenas quando a lógica
    da função realmente mudar.
*/

  if(userRequestStatus === 'loading'){
    return <div>Carregando usuário...</div>
  }



  return <ul>
    <li>Nome: {user?.name}</li>
    <li>UserName: {user?.id}</li>
  </ul>
}