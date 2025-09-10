import Header from "./Header";
import Footer from "./Footer";
import "../App.css";

function Layout({ children }) {
  return (
    <>
      <Header />
      <div className="container">{children}</div>
      <Footer />
    </>
  );
}

export default Layout;
