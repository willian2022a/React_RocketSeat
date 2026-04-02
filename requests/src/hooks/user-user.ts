import React from "react"
import { api, fetcher } from "../helpers/api";
import type { User } from "../models/user";

export default function useUser(){
  const [user, setUser] = React.useState<User | null>(null);
  const [requestStatus, setRequestStatus] = React.useState<'idle' | 'loading' | 'saving'>('idle');

  const getUser = React.useCallback(async (username:string) => {
    try {
      setRequestStatus('loading');

      const data = await fetcher(`/users/${username}`);
      setUser(data);
    }catch (error) {
      console.error(error)
      alert("Erro ao buscar dados")
    } finally {
      setRequestStatus('idle')
    }
  }, [])


  async function createUser(payload:User){
    try {
      setRequestStatus('saving')
      await api('/users',{
        method: "POST",
        body:JSON.stringify(payload),
        headers: {"Content-Type": "application/json"} /* necessário passar qual o tipo de conteúdo está sendo enviado,
        para que o servidor não ignore o conteúdo do body*/
      })
      alert("Usuário criado com sucesso")

    } catch (error) {
      console.error(error)
      alert("Erro ao criar usuário")
    } finally {
      setRequestStatus('idle')
    }
  }

  return {
    user,
    userRequestStatus: requestStatus,
    getUser,
    createUser
  }
}