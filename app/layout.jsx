import "./globals.css";

export const metadata = {
  title: "Ahmed Ebeedy | Front-End Developer",
  description:
    "Ahmed Ebeedy is a front-end developer building responsive web experiences, AI-powered products, and thoughtful visual content.",
  openGraph: {
    title: "Ahmed Ebeedy | Front-End Developer",
    description:
      "Front-end development, AI-powered experiences, graphic design, and video editing.",
    type: "website",
  },
  icons: {
    icon: "/AhmedEbeedy/mylogo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
