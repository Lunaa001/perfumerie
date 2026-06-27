import { Helmet } from "react-helmet-async";
import { Hero } from "../components/home/Hero";
import { AboutUs } from "../components/home/AboutUs";
import { FeaturedProducts } from "../components/home/FeaturedProducts";
import { BrandsStrip } from "../components/home/BrandsStrip";
import { Benefits } from "../components/home/Benefits";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Perfumerie L'Essence | Perfumería Premium</title>
        <meta
          name="description"
          content="Descubre fragancias de diseñador, árabes y de nicho en Perfumerie L'Essence. Calidad premium, atención personalizada y compra fácil por WhatsApp."
        />
        <meta property="og:title" content="Perfumerie L'Essence | Perfumería Premium" />
        <meta
          property="og:description"
          content="Fragancias exclusivas de diseñador, árabes y de nicho."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <Hero />
      <AboutUs />
      <FeaturedProducts />
      <BrandsStrip />
      <Benefits />
    </>
  );
}
