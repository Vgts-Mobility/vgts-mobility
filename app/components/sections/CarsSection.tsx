import { supabase } from "@/lib/supabase";
import CarsSlider from "./CarsSlider";
import { getTranslations } from "next-intl/server";

export default async function CarsSection() {
  const t = await getTranslations("cars");

  const { data: cars, error } = await supabase
    .from("cars")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    return (
      <section className="py-12 text-center text-red-500 sm:py-14">
        <h2 className="text-xl font-bold sm:text-2xl">
          {t("loadError")}
        </h2>

        <p className="mt-2 text-sm">
          {error.message}
        </p>
      </section>
    );
  }

  if (!cars || cars.length === 0) {
    return (
      <section className="py-12 text-center text-sm text-white sm:py-14">
        {t("empty")}
      </section>
    );
  }

  const getStatusOrder = (status: string | null) => {
    const value = status?.trim().toLocaleLowerCase("uk-UA") ?? "";
    if (value === "в наличии" || value === "в наявності") return 0;
    if (value === "резерв" || value === "зарезервовано") return 1;
    if (value === "в дорозі" || value === "na cestě") return 2;
    if (value === "продано" || value === "prodáno") return 3;
    return 99;
  };

  const sortedCars = [...cars].sort(
    (a, b) => getStatusOrder(a.status) - getStatusOrder(b.status)
  );

  return <CarsSlider cars={sortedCars} />;
}