import "./globals.css";

export const metadata = {
  title: "Kiran Patil | Developer & SAP S/4HANA EWM",
  description: "Portfolio of Kiran Patil — Computer Science Engineer with interests in full-stack development, SAP S/4HANA EWM, and computer vision.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@900&display=swap" /><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/devicon@2.17.0/devicon.min.css" /></head>
      <body>{children}</body>
    </html>
  );
}
