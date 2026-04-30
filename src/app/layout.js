import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-product",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Team Task Manager",
  description: "Collaborative task and project management app",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#101114]" style={{ fontFamily: "var(--font-product), 'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}