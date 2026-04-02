import React from "react";
import useUser from "../hooks/user-user";
import type { User } from "../models/user";

export default function UserNewForm(){
  const formRef = React.useRef<HTMLFormElement>(null);
  const { createUser, userRequestStatus } = useUser();

  async function handleSubmit(e: React.SubmitEvent){
    if (!formRef.current){
      return;
    }


    e.preventDefault() /* função para previnir o efeito de recarregar a página e não
    deixar com que isso aconteça, para não recarregar o projeto que um SPA */

    const data = new FormData(formRef.current)

    const payload = {
      id: data.get('id'),
      name: data.get('name')
    }

    await createUser(payload as User)
  }

  return <form ref={formRef} onSubmit={handleSubmit}>
    <div>
      <input placeholder="Username" name="id" required />
    </div>
    <div>
      <input placeholder="Nome" name="name" required />
    </div>
    <div>
      <button type="submit">
        { userRequestStatus === 'saving' ? "Criando..." : "Criar Usuário" }
        Criar usuário
      </button>
    </div>
  </form>
}