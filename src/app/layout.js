import localFont from "next/font/local";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const titilliumWebBold = localFont({
  src: "./fonts/TitilliumWeb-Bold.ttf",
  variable: "--font-titillium-web-bold",
});
const titilliumWebSemiBold = localFont({
  src: "./fonts/TitilliumWeb-SemiBold.ttf",
  variable: "--font-titillium-web-semi-bold",
});
const titilliumWebRegular = localFont({
  src: "./fonts/TitilliumWeb-Regular.ttf",
  variable: "--font-titillium-web-regular",
});
const titilliumWebLight = localFont({
  src: "./fonts/TitilliumWeb-Light.ttf",
  variable: "--font-titillium-web-light",
});

export const metadata = {
  title: "Ritchie Poh",
  description: "Ritchie's developer portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${titilliumWebBold.variable} ${titilliumWebLight.variable} ${titilliumWebRegular.variable} ${titilliumWebSemiBold.variable} antialiased no-scrollbar`}
      >
        {/* Top navigation bar that will be shared for all pages. */}
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
