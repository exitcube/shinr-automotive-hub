import { ReactNode } from "react";
import Header from "./header";
import Footer from "./footer";

interface LayoutProps {
  children: ReactNode;
  showHeader?: boolean;
}

const Layout = ({ children, showHeader = true }: LayoutProps) => {
  return (
    <>
      {showHeader && <Header />}
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
