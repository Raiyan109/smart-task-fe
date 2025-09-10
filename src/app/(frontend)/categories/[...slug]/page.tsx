import Container from "@/components/Reusable/Container/Container";
import { Metadata } from "next";

type ProductCategoriesProps = {
  params: {
    slug: string[];
  };
};

function formatTitle(text: string): string {
  return text
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: ProductCategoriesProps): Promise<Metadata> {
  const { slug } = params;

  const rawTitle = slug[slug.length - 1];
  const title = formatTitle(rawTitle);

  return {
    title,
  };
}

const CategoriesFilterPage = ({ params }: ProductCategoriesProps) => {
  const { slug } = params;

  return (
    <section>
      <Container>
        
        <h2>{slug}</h2>
      </Container>
    </section>
  );
};

export default CategoriesFilterPage;
