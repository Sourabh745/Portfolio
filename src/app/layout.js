import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/context/ThemeProvider";
import { AuthProvider } from "@/context/AuthProvider";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "ST - Portfolio",
  description:
    "Full Stack Developer specializing in React, Next.js and modern web technologies",
  keywords: ["portfolio", "developer", "react", "nextjs"],
  openGraph: {
    title: "ST - Portfolio",
    description: "Full Stack Developer Portfolio",
    url: "https://yourportfolio.com",
    siteName: "Your Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sourabh Thapliyal - Developer Portfolio",
      },
    ],

  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/og-image.png" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <AuthProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: "#1a1a2e",
                  color: "#ededed",
                  border: "1px solid #6c63ff",
                  borderRadius: "12px",
                  fontSize: "14px",
                },
                success: {
                  iconTheme: {
                    primary: "#6c63ff",
                    secondary: "#ffffff",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#ff6584",
                    secondary: "#ffffff",
                  },
                },
              }}
            />
            {children}
            <Analytics />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}