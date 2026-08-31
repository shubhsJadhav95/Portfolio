import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shubham Jadhav — Java Developer & DevOps Engineer",
  description:
    "Portfolio of Shubham Machindra Jadhav — Java microservices developer and DevOps/Cloud engineer. Spring Boot, AWS, Kubernetes, Terraform, CI/CD.",
  keywords: [
    "Java Developer",
    "DevOps Engineer",
    "Spring Boot",
    "AWS",
    "Kubernetes",
    "Terraform",
    "Docker",
    "Portfolio",
  ],
  authors: [{ name: "Shubham Machindra Jadhav" }],
  openGraph: {
    title: "Shubham Jadhav — Java Developer & DevOps Engineer",
    description:
      "Portfolio of Shubham Machindra Jadhav — Java microservices developer and DevOps/Cloud engineer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
