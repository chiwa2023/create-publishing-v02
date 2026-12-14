import type { SelectOptionNumberDtoInterface } from "seijishikin-jp-normalize_common-tool";

export default function getTableYearList(): SelectOptionNumberDtoInterface[] {

    const jsonString: string | null = sessionStorage.getItem("tableYearList");
    if (null === jsonString) {
        return [];
    } else {
        return JSON.parse(jsonString) as SelectOptionNumberDtoInterface[];
   }
}