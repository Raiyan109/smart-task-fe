import Container from "@/components/Reusable/Container/Container";

const PosterTwo = () => {
  return (
    <Container>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-3 my-3 lg:my-10">
        <div className=" w-full h-[150px] md:h-[230px] lg:h-[220px] xl:h-[250px]">
          <img
            src="https://dazzle.com.bd/_next/image?url=https%3A%2F%2Fdazzle.sgp1.cdn.digitaloceanspaces.com%2F57517%2Fredmi-note-14.jpg&w=1080&q=75"
            alt="banner-one"
            className="rounded-lg w-full h-full"
          />
        </div>
        <div className=" w-full h-[150px] md:h-[230px] lg:h-[220px] xl:h-[250px]">
          <img
            src="https://dazzle.com.bd/_next/image?url=https%3A%2F%2Fdazzle.sgp1.cdn.digitaloceanspaces.com%2F54745%2Fz-fold-7.jpg&w=1080&q=75"
            alt="banner-one"
            className="rounded-lg w-full h-full"
          />
        </div>
      </section>
    </Container>
  );
};

export default PosterTwo;
