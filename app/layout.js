import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// ─── Polices optimisées (chargées par Next.js automatiquement) ───
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// ─── Métadonnées du site (SEO + partage réseaux) ───
export const metadata = {
  title: "LEVL STUDIO — We craft what doesn't exist yet.",
  description:
    "AI Creative Producer. Direction artistique et production d'images & vidéos par intelligence artificielle. Pour les marques qui veulent créer ce qui n'existe pas encore.",
  keywords: [
    "AI Creative Producer",
    "production IA",
    "direction artistique",
    "LEVL Studio",
    "création visuelle IA",
  ],
  openGraph: {
    title: "LEVL STUDIO — We craft what doesn't exist yet.",
    description:
      "AI Creative Producer. Direction artistique et production d'images & vidéos par intelligence artificielle.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${inter.variable} ${mono.variable}`}
    >
      <body>
        {/* Grain cinématographique global */}
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
