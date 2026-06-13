import "./globals.css";

export const metadata = {
  title: "Task Manager",
  description: "Mini task manager with Zustand",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
