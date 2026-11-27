import "./globals.css";

export const metadata = {
  title: "NEXORA | Creative Digital Agency",
  description:
    "NEXORA is a creative digital agency specializing in web design, development, branding and UI/UX design.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}