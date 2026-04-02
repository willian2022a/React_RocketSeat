import UserInfo from "./components/user-info";
import UserNewForm from "./components/user-new-form";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import UsersList from "./components/users-list";

const queryClient = new QueryClient();

/*
  Qual é a responsabilidade principal do React Query?
  R: Gerenciar requisições HTTP, cache, estados de carregamento/erro e revalidação dos dados sem muitos useStates manuais.
*/

function App() {
  return <>
    <QueryClientProvider client={queryClient}>
        <UserInfo/>
        <hr />
        <UserNewForm/>
        <hr />
        <UsersList/>
    </QueryClientProvider>


  </>
}

export default App
