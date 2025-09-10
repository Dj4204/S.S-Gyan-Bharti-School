import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ flex: 1, width: "100%", padding: "20px" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
