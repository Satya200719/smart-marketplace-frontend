import Header from "./Header";
import Footer from "./Footer";
import "../../index.css";

export default function MainLayout() {
  return (
    <div>
      <Header />
      <main className="main"></main>
      <Footer />
    </div>
  );
}
