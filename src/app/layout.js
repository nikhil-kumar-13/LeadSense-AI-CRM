import "./globals.css";

export const metadata = {
  title: "LeadSense – AI-Powered CRM",
  description:
    "AI-Powered CRM for small businesses built with Next.js, MongoDB, and Python Flask.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
