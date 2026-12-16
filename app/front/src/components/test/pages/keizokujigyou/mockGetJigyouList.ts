import { KeizokujigyouOptionDto, type KeizokujigyouOptionDtoInterface } from "../../../main/dto/keizokujigyou/keizokujigyouOptionDto";

export default function mockGetJigyouList(): KeizokujigyouOptionDtoInterface[] {
    const bussinessList: KeizokujigyouOptionDtoInterface[] = [];

    bussinessList.push(createDto("4973-1", "機関誌「傍観」発行", "3-15_3"));
    bussinessList.push(createDto("4975-8", "政治資金パーティずぶずぶの会 開催", "10-15_5"));

    return bussinessList;
}

function createDto(value: string, text: string, type: string): KeizokujigyouOptionDtoInterface {
    const dto: KeizokujigyouOptionDtoInterface = new KeizokujigyouOptionDto();
    dto.value = value;
    dto.text = text;
    dto.keizokuJigyouType = type;
    return dto;
}
