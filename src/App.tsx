import { Routes, Route } from "react-router-dom";
import Layout from "./components/ui/layout";
import Home from "./pages/home";
import Contact from "./pages/Contact";
import PageNotFound from "./pages/NotFound";

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/contact"
        element={
          <Layout showHeader={false}>
            <Contact />
          </Layout>
        }
      />
      <Route
        path="*"
        element={
          <Layout>
            <PageNotFound />
          </Layout>
        }
      />
    </Routes>
  );
};

export default App;
