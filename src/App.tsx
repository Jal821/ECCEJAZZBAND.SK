import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import { LangProvider } from "@/lib/i18n";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LangProvider lang="sk"><Index /></LangProvider>} />
      <Route path="/en" element={<LangProvider lang="en"><Index /></LangProvider>} />
      <Route path="/de" element={<LangProvider lang="de"><Index /></LangProvider>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
