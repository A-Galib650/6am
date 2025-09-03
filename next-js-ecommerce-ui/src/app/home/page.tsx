import Banner from "@/components/Banner";
import CategorySlider from "@/components/CategorySlider";
import HighlightsSlider from "@/components/HighlightsForYou";
import ProductSlider from "@/components/MostPopularItems";
import RecommendedStoreSlider from "@/components/RecommendedStore";
import RightSideIcons from "@/components/RightSideIcons";
import SpecialOfferCarousel from "@/components/SpecialOffer";
import TwoImageFlex from "@/components/TwoImageFlex"
import TopOffers from "@/components/TopOffer"
import FourImageFlex from "@/components/FourImageFlex"
import BestReviewedItems from "@/components/BestReviewItems"
import JustForYou from "@/components/JustForYou"
import BestStoreNearby from "@/components/BestStoreNearby"
import EarnWhileYouShop from "@/components/EarnWhileYouShop"



export default function Home() {
  return (
<div>

    <Banner />
    <div>
      <main>
        <RightSideIcons />
      </main>
    <CategorySlider />
    </div>
    <RecommendedStoreSlider />
    <main>
      <HighlightsSlider />
    </main>

    <main>
      <ProductSlider />
    </main>
    <main>
      <TwoImageFlex />
    </main>

    <main>
      <SpecialOfferCarousel />
    </main>
    
    <main>
      <TopOffers />
    </main>

     <main>
      <FourImageFlex />
    </main>

    <main>
      <BestReviewedItems />
    </main>

    <JustForYou />

    <main>

        <BestStoreNearby />
      
      </main>

    <main>

      <EarnWhileYouShop />

      </main>

   

   

</div>
     
  );
}
