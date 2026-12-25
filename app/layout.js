import "./globals.css";

export const metadata = {
  title: "Kiran Patil | Full stack developer",
  description: "Full stack developer with SAP S/4HANA EWM project experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans leading-relaxed antialiased">{children}</body>
    </html>
  );
}
