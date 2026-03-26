import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="main-layout">
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  );
}