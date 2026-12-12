import ShopHeading from "../components/ShopHeading";

export default function ShopScreen({
  searchParams,
}: {
  searchParams: {
    page?: string | undefined;
  };
}) {
  return (
    <>
      <ShopHeading searchParams={searchParams} />
    </>
  );
}
