import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gp-bone">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
