import BannerWrapper from "@/components/Frontend/Home/Banner/BannerWrapper";
import BestDealWrapper from "@/components/Frontend/Home/BestDealProducts/BestDealWrapper";
import CategoryWrapper from "@/components/Frontend/Home/Category/CategoryWrapper";
import PosterOne from "@/components/Frontend/Home/Poster/PosterOne";
import PosterTwo from "@/components/Frontend/Home/Poster/PosterTwo";
import RecentlyAddedWrapper from "@/components/Frontend/Home/RecentlyAdded/RecentlyAddedWrapper";
import Features from "@/components/Frontend/Home/TrustFeatures/TrustFeatures";

const Home = () => {
  return (
    <section className="bg-background">
      <BannerWrapper />
      <Features />
      <CategoryWrapper />
      <BestDealWrapper />
      <PosterOne />
      <RecentlyAddedWrapper />
      <PosterTwo />
    </section>
  );
};

export default Home;
