import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Açaí Garden - Pedidos",
  description: "Sistema de gerenciamento de pedidos Açaí Garden",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Providers>
          <main className="min-h-screen bg-neutral-50 flex flex-col">
            {/* Top Navigation could go here */}
            <header className="bg-purple-900 text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-50">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 bg-white rounded-full overflow-hidden border-2 border-green-500">
                  <Image
                    src="/logo.png"
                    alt="Açaí Garden Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <h1 className="text-xl font-bold">Açaí Garden</h1>
              </div>
              <nav className="space-x-4">
                <a href="/" className="hover:text-green-400 font-medium transition-colors">Novo Pedido</a>
                <a href="/kitchen" className="hover:text-green-400 font-medium transition-colors">Cozinha</a>
              </nav>
            </header>

            {/* Background Watermark */}
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 opacity-10">
              <div className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px]">
                <Image
                  src="/logo.png"
                  alt="Background Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 flex-1 flex flex-col">
              {children}

              <footer className="bg-purple-900 text-white py-6 mt-auto border-t border-purple-800">
                <div className="container mx-auto flex flex-col items-center gap-6">

                  {/* Logo Centered */}
                  <div className="flex items-center gap-3 bg-white/10 px-6 py-2 rounded-full backdrop-blur-sm">
                    <div className="w-10 h-10 relative bg-white rounded-full overflow-hidden border-2 border-green-500">
                      <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                    </div>
                    <span className="font-bold text-xl tracking-wide">Açaí Garden</span>
                  </div>

                  {/* Social Links Centered */}
                  <div className="flex flex-col md:flex-row gap-6 items-center w-full justify-center">

                    {/* WhatsApp Link */}
                    <a
                      href="https://wa.me/5513996620619"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg group"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="fill-white stroke-none group-hover:animate-pulse">
                        <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.966-.944 1.164-.173.199-.347.223-.647.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.767-.721 2.016-1.417.248-.696.248-1.292.173-1.417-.074-.125-.272-.199-.572-.35z" />
                        <path d="M21 16.5a9 9 0 1 1-6.19-15.19 2.5 2.5 0 0 0 1.65-.63 11 11 0 1 0 5.48 14.86z" style={{ display: 'none' }} /> {/* Custom path for simple phone icon style, using standard logo path below instead */}
                        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" className="stroke-white fill-none" />
                      </svg>
                      <span className="font-bold text-lg">+55 (13) 99662-0619</span>
                    </a>

                    {/* Instagram Link */}
                    <a
                      href="https://www.instagram.com/acaigarden_santos/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 hover:opacity-90 text-white px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-white">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <span className="font-bold text-lg">@acaigarden_santos</span>
                    </a>

                  </div>

                  <div className="text-white/40 text-sm mt-4">
                    &copy; {new Date().getFullYear()} Açaí Garden. Todos os direitos reservados.
                  </div>
                </div>
              </footer>
            </div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
