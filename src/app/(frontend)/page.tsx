import BannerWrapper from "@/components/Frontend/Home/Banner/BannerWrapper";
import BestDealWrapper from "@/components/Frontend/Home/BestDealProducts/BestDealWrapper";
import CategoryWrapper from "@/components/Frontend/Home/Category/CategoryWrapper";
import PosterOne from "@/components/Frontend/Home/Poster/PosterOne";
import Features from "@/components/Frontend/Home/TrustFeatures/TrustFeatures";

const Home = () => {
  return (
    <section className="bg-background">
      <BannerWrapper />
      <Features />
      <CategoryWrapper />
      <BestDealWrapper />
      <PosterOne />
    </section>
  );
};

export default Home;
