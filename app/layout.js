import "./globals.css";


export const metadata = {
  title: "Wind App",
  description: "Wind App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
