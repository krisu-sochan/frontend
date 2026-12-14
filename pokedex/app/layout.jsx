import "./globals.css";

export const metadata = {
  title: "Pokédex",
  description: "Simple Pokémon encyclopedia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
