import { company } from "@/lib/site-data";

const BUILDING = "N&E BLD.6F";

/**
 * 住所の表示。建物名（N&E BLD.6F）が2行に分かれないよう、建物名だけを1かたまりにする。
 * 折り返すときは、建物名の前で折り返す。
 */
export function AddressText({ value = company.address }: { value?: string }) {
  const i = value.indexOf(BUILDING);
  if (i < 0) return <>{value}</>;
  return (
    <>
      {value.slice(0, i)}
      <span className="whitespace-nowrap">{BUILDING}</span>
      {value.slice(i + BUILDING.length)}
    </>
  );
}
