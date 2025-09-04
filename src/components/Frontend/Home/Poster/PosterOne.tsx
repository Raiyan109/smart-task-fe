import Container from "@/components/Reusable/Container/Container";

const PosterOne = () => {
  return (
    <section>
      <Container>
        <div className=" w-full h-[120px] md:h-[200px] lg:h-[320px] xl:h-[450px] my-5 lg:my-10">
          <img
            src="https://dazzle.com.bd/_next/image?url=https%3A%2F%2Fdazzle.sgp1.cdn.digitaloceanspaces.com%2F33006%2Fwhy-dazzle-care.png&w=3840&q=75"
            alt="banner-one"
            className="rounded-lg w-full h-full"
          />
        </div>
      </Container>
    </section>
  );
};

export default PosterOne;
