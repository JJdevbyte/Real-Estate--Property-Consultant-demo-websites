import RealEstateHero from "@/components/RealEstateHero";
import PropertyGrid from "@/components/PropertyGrid";
import TrustProfile from "@/components/TrustProfile";

export default function Home() {
  return (
    <main className="min-h-screen">
      <RealEstateHero />
      <PropertyGrid />
      <TrustProfile />
    </main>
  );
}
