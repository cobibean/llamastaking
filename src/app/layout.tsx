import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThirdwebProvider } from "thirdweb/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LoFi Llama Staking",
  description:
    "Stake your LoFi Llamas NFTs and earn rewards! Use your rewards to participate in the VESTA ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/favicon.ico" sizes="any" />
      </head>
      <body className={inter.className}>
        <ThirdwebProvider>{children}</ThirdwebProvider>
        <footer className="bg-purple-600 text-white text-center py-4">
          <div className="flex justify-evenly items-center text-2xl">
            <a
              href="LoFillamas.com"
              className="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Mint NFTs
            </a>
            <a
              href="https://x.com/LoFiLlamas_"
              className="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
            <a
              href="https://t.me/+IEYpewm4CF84ODQx"
              className="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Telegram
            </a>
            <a
              href="#"
              className="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              LoFiLlamas.com
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
