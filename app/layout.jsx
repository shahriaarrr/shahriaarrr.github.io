import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "Shahriar Ghasempour — Backend Developer",
  description:
    "The portfolio of Shahriar Ghasempour, a developer building thoughtful backends, APIs, and useful web tools.",
  icons: {
    icon: "/my_logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
