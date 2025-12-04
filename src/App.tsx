import { Routes, Route } from "react-router-dom";
import Layout from "./components/ui/layout";
import Home from "./pages/home";
import PageNotFound from "./pages/NotFound";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Layout>
  );
};

export default App;
