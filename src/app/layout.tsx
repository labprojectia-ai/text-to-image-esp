import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Generador de Imágenes IA",
  description: "Genera imágenes increíbles usando IA con Stable Diffusion",
  keywords: "IA, generación de imágenes, Stable Diffusion, arte digital",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-gradient-to-br from-purple-50 to-blue-50 min-h-screen`}>
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
