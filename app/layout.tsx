import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "TaskFlow - Gestão de Tarefas Kanban",
  description: "Gerencie suas tarefas de forma eficiente com o TaskFlow. Sistema Kanban completo com autenticação, filtros e muito mais.",
  keywords: ["kanban", "tarefas", "gestão", "produtividade", "taskflow"],
  authors: [{ name: "TaskFlow Team" }],
  openGraph: {
    title: "TaskFlow - Gestão de Tarefas Kanban",
    description: "Gerencie suas tarefas de forma eficiente com o TaskFlow",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
