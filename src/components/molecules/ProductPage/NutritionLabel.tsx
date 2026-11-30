import { cn } from "@/utils";
import type { NutritionRow } from "./types";

interface NutritionLabelProps {
  rows: NutritionRow[];
  servingSize: string;
  servingsPerContainer: string;
  productName: string;
}

export default function NutritionLabel({
  rows,
  servingSize,
  servingsPerContainer,
  productName,
}: NutritionLabelProps) {
  const [calories, ...rest] = rows;
  return (
    <figure className="w-full max-w-sm rounded-sm border-2 border-b-red-dark bg-white p-4 text-b-red-dark">
      <figcaption className="border-b-8 border-b-red-dark pb-2">
        <p className="text-3xl font-bold leading-none">Información nutricional</p>
        <p className="mt-2 text-sm">{productName}</p>
        <p className="mt-1 text-sm">
          {servingsPerContainer} porciones por envase
        </p>
        <p className="flex justify-between font-bold">
          <span>Tamaño de porción</span>
          <span>{servingSize}</span>
        </p>
      </figcaption>
      <table className="w-full text-sm">
        <caption className="sr-only">Valores por porción y por 100 g</caption>
        <thead>
          <tr className="border-b border-b-red-dark/40 text-xs">
            <th scope="col" className="py-1 text-left font-normal" />
            <th scope="col" className="py-1 text-right font-normal">100 g</th>
            <th scope="col" className="w-20 py-1 text-right font-bold">Porción</th>
          </tr>
        </thead>
        <tbody>
          {calories && (
            <tr className="border-b-4 border-b-red-dark">
              <th scope="row" className="py-1 text-left text-2xl font-bold">{calories.label}</th>
              <td className="py-1 text-right">{calories.per100}</td>
              <td className="py-1 text-right text-2xl font-bold">{calories.perServing}</td>
            </tr>
          )}
          {rest.map((row) => (
            <tr key={row.label} className="border-b border-b-red-dark/40 last:border-b-0">
              <th
                scope="row"
                className={cn("py-1 text-left", row.indent ? "pl-4 font-normal" : "font-bold")}
              >
                {row.label}
              </th>
              <td className="py-1 text-right">{row.per100}</td>
              <td className="py-1 text-right font-semibold">{row.perServing}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
