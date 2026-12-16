import { SelectOptionStringDto, type SelectOptionStringDtoInterface } from "seijishikin-jp-normalize_common-tool";

export default function getBuissinessTypeList(hasKaihi: boolean): SelectOptionStringDtoInterface[] {

    const jigyouTypeList: SelectOptionStringDtoInterface[] = [];

    jigyouTypeList.push(createDto("0", "未設定"));
    jigyouTypeList.push(createDto("3-15_3", "機関誌発行[収入様式3/支出様式15-3]"));
    jigyouTypeList.push(createDto("3-15_6", "その他事業[収入様式3/支出様式15-6]"));
    jigyouTypeList.push(createDto("8-0", "寄付あっせん[収入様式3]"));
    jigyouTypeList.push(createDto("10-15_5", "特定政治資金パーティ[収入様式10/支出様式15-5]"));
    jigyouTypeList.push(createDto("12-15_5", "政治資金パーティうちあっせん[収入様式12/支出様式15-5]"));

    if (hasKaihi) {
        jigyouTypeList.push(createDto("3-0", "会費(党費)[収入様式3/支出なし]"));
    }

    return jigyouTypeList;
}

function createDto(value: string, text: string): SelectOptionStringDtoInterface {
    const dto: SelectOptionStringDtoInterface = new SelectOptionStringDto();
    dto.value = value;
    dto.text = text;
    return dto;
}
