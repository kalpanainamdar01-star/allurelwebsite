import { Cormorant_Garamond, Jost } from "next/font/google";
import "@/styles/globals.css";
import Preloader from "@/components/layout/Preloader";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body", display: "swap" });

export const metadata = {
  title: "All Allurel Apparel Private Limited | Ladies Dresses & Sarees",
  description: "All Allurel Apparel Private Limited. Silk sarees, designer dresses, festive wear, lehengas and anarkalis.",
  openGraph: { title: "All Allurel Apparel Private Limited", description: "Ladies dresses and sarees.", images: ["/images/img20.jpg"] },
};

export const viewport = { themeColor: "#3B0A0A", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Preloader />
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
