import "./globals.css";

export const metadata = {
  title: "Sigma Outbound Composer",
  description: "Chet Morgis — Sigma Computing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
