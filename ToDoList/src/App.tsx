import { BrowserRouter, Route, Routes } from "react-router"
import LayoutMain from "./pages/layout-main"
import PageComponents from "./pages/page-components"
import PageHome from "./pages/page-home"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutMain/>}>
          <Route index element={<PageHome/>}/>
          <Route path="/componentes" element={<PageComponents/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

/*
  Instalando o plugin "vite-plugin-svgr" e colocando o "?react" no final da importação dos
  svg(s), o react me retorna a importação encapsulando meu svg como componente react.
*/