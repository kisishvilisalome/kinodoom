
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

import { Bebas_Neue, Poppins } from "next/font/google";

const bebas = Bebas_Neue({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata = {
  title: "Kinodoom",
  description: "Movie ratings hub built with Next.js and React. Browse, filter, and rate films.",
};

const linksArray = [
  {
    title: "Main",
    path: "/",
  },
  {
    title: "About",
    path: "/about",
  },
  {
    title: "Movies",
    path: "/movies",
  },
  {
    title: "Manage",
    path: "/crud",
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${poppins.variable}`}>
      <body>
        <Header navigationData={linksArray} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
