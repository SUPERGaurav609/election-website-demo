import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { SiteDataProvider } from "@/context/SiteDataContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SiteDataProvider>
      <Component {...pageProps} />
    </SiteDataProvider>
  );
}
