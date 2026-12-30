import { Poppins } from "next/font/google";
import "./globals.css";
// import Navbar from "./components/Navbar";
import AOSProvider from "./components/AOSProvider";
// language
import { LanguageProvider } from "@/context/LanguageContext";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Ardita - Portofolio",
  description: "Website Portofolio Putu Ardita",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={poppins.className}>
        <main className="pt-20">
          <AOSProvider />
          <LanguageProvider>{children}</LanguageProvider>
        </main>
      </body>
    </html>
  );
}
