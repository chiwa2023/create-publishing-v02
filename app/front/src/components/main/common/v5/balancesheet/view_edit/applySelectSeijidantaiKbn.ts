import {
    ShuushiDocV5KatsudouKuikiConstants,
    ShuushiDocV5KokkaiGiinShubestuConstants,
    ShuushiDocV5KoushokuKbn,
    ShuushiDocV5ShikinKanridantaiUmuConstants
} from 'seijishikin-jp-normalize';
import { SeijidantaiDantaiKbnConstants } from 'seijishikin-jp-normalize_common-tool';
import type { SeijidantaiMasterEntityInterface } from '../../../../entity/seijidantaiMasterEntity';
import type { SelectSeijidantaiKbnDtoInterface } from '../../../../dto/establish/selectSeijidantaiKbnDto';

// 政治団体区分定数
export const CNT_PARTY: string = "1";
export const CNT_PARTY_MANAGE_FUNDS: string = "2";
export const CNT_PARTY_BRANCH: string = "3";
export const CNT_COUNTRY_PARLIAMENT: string = "4";
export const CNT_COUNTRY_PARLIAMENT_SUPPORT: string = "5";
export const CNT_LOCALITY_PARLIAMENT: string = "6";
export const CNT_LOCALITY_PARLIAMENT_SUPPORT: string = "7";
export const CNT_SPECIAL_PARTY_ORGANIZATION: string = "8";
export const CNT_PURPOSE_ORGANIZATION: string = "9";
export const CNT_ORGANIZATION_BRANCH: string = "10";

/**
 * 国会議員・地方議員の情報をクリアする
 */
function clearPoliticians(entity: SeijidantaiMasterEntityInterface): void {
    entity.politician1Name1 = "";
    entity.politician1Name2 = "";
    entity.politician1NameKana = "";
    entity.politician1GiinShubetsu = 0;
    entity.politician1GenshokuKouho = -1;
    entity.politician1GiinShubetsuString = "";
    entity.politician1GenshokuKouhoString = "";
    entity.politician1PrefCode = "";
    entity.politician1PrefName = "";
    entity.politician1LocalGovCode = "";
    entity.politician1LocalGovName = "";

    entity.politician2Name1 = "";
    entity.politician2Name2 = "";
    entity.politician2NameKana = "";
    entity.politician2GiinShubetsu = 0;
    entity.politician2GenshokuKouho = -1;
    entity.politician2GiinShubetsuString = "";
    entity.politician2GenshokuKouhoString = "";
    entity.politician2PrefCode = "";
    entity.politician2PrefName = "";
    entity.politician2LocalGovCode = "";
    entity.politician2LocalGovName = "";

    entity.politician3Name1 = "";
    entity.politician3Name2 = "";
    entity.politician3NameKana = "";
    entity.politician3GiinShubetsu = 0;
    entity.politician3GenshokuKouho = -1;
    entity.politician3GiinShubetsuString = "";
    entity.politician3GenshokuKouhoString = "";
    entity.politician3PrefCode = "";
    entity.politician3PrefName = "";
    entity.politician3LocalGovCode = "";
    entity.politician3LocalGovName = "";
}

/**
 * DTOから国会議員情報を複写する
 */
function copyPoliticiansFromDto(entity: SeijidantaiMasterEntityInterface, dto: SelectSeijidantaiKbnDtoInterface): void {
    entity.politician1Name1 = dto.politician1Name1;
    entity.politician1Name2 = dto.politician1Name2;
    entity.politician1NameKana = dto.politician1NameKana;
    entity.politician1GiinShubetsu = dto.politician1GiinShubetsu;
    entity.politician1GenshokuKouho = dto.politician1GenshokuKouho;
    entity.politician1PrefCode = dto.politician1PrefCode;
    entity.politician1PrefName = dto.politician1PrefName;
    entity.politician1LocalGovCode = dto.politician1LocalGovCode;
    entity.politician1LocalGovName = dto.politician1LocalGovName;
    entity.politician1GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(entity.politician1GiinShubetsu);
    entity.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(entity.politician1GenshokuKouho);

    entity.politician2Name1 = dto.politician2Name1;
    entity.politician2Name2 = dto.politician2Name2;
    entity.politician2NameKana = dto.politician2NameKana;
    entity.politician2GiinShubetsu = dto.politician2GiinShubetsu;
    entity.politician2GenshokuKouho = dto.politician2GenshokuKouho;
    entity.politician2PrefCode = dto.politician2PrefCode;
    entity.politician2PrefName = dto.politician2PrefName;
    entity.politician2LocalGovCode = dto.politician2LocalGovCode;
    entity.politician2LocalGovName = dto.politician2LocalGovName;
    entity.politician2GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(entity.politician2GiinShubetsu);
    entity.politician2GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(entity.politician2GenshokuKouho);

    entity.politician3Name1 = dto.politician3Name1;
    entity.politician3Name2 = dto.politician3Name2;
    entity.politician3NameKana = dto.politician3NameKana;
    entity.politician3GiinShubetsu = dto.politician3GiinShubetsu;
    entity.politician3GenshokuKouho = dto.politician3GenshokuKouho;
    entity.politician3PrefCode = dto.politician3PrefCode;
    entity.politician3PrefName = dto.politician3PrefName;
    entity.politician3LocalGovCode = dto.politician3LocalGovCode;
    entity.politician3LocalGovName = dto.politician3LocalGovName;
    entity.politician3GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(entity.politician3GiinShubetsu);
    entity.politician3GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(entity.politician3GenshokuKouho);
}

export interface ApplySelectSeijidantaiKbnResult {
    disablePurposeEdit: boolean;
}

/**
 * 政治団体区分一括選択Dtoの内容を政治団体マスタEntityに反映する
 * @param entity 編集中の政治団体マスタEntity
 * @param sendDto 政治団体区分一括選択Dto
 * @returns 目的編集フラグなどの付加情報
 */
export default function applySelectSeijidantaiKbn(
    entity: SeijidantaiMasterEntityInterface,
    sendDto: SelectSeijidantaiKbnDtoInterface
): ApplySelectSeijidantaiKbnResult {
    let disablePurposeEdit = true;

    switch (sendDto.organizationKbn) {
        // Q1.政党要件を満たす政党である
        case CNT_PARTY:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SEITOU;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
            clearPoliticians(entity);
            entity.kokkaiGiinDantaiKbn = 0;
            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.kanriDantaiPeriodStart = "";
            entity.kanriDantaiPeriodEnd = "";
            entity.kanriDantaiPeriodRest = "";
            disablePurposeEdit = true;
            entity.dantaiPurpose = "法の基準を満たす政党としての政治活動";
            break;

        // Q2.(各議員でなく、政党への唯一の資金提供窓口である)政治資金団体である
        case CNT_PARTY_MANAGE_FUNDS:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
            clearPoliticians(entity);
            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.kokkaiGiinDantaiKbn = 0;
            entity.kanriDantaiPeriodStart = "";
            entity.kanriDantaiPeriodEnd = "";
            entity.kanriDantaiPeriodRest = "";
            disablePurposeEdit = true;
            entity.dantaiPurpose = "政党の唯一の資金窓口である政治資金管理活動";
            break;

        // Q3.政党要件を満たす政党の支部である
        case CNT_PARTY_BRANCH:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SEITOU_SHIBU;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
            clearPoliticians(entity);
            entity.kokkaiGiinDantaiKbn = 0;
            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.kanriDantaiPeriodStart = "";
            entity.kanriDantaiPeriodEnd = "";
            entity.kanriDantaiPeriodRest = "";
            disablePurposeEdit = true;
            entity.dantaiPurpose = "政党支部としての政治活動";
            break;

        // Q4.代表者は国会議員の現職である
        case CNT_COUNTRY_PARLIAMENT: {
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
            copyPoliticiansFromDto(entity, sendDto);
            entity.kokkaiGiinDantaiKbn = 1;
            disablePurposeEdit = true;
            entity.dantaiPurpose = "代表者" + sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "の政治活動";

            if (sendDto.isFundsManageOrg) {
                entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.ARI;
                entity.shikinDaihyouName1 = entity.daihyoushaNameLast;
                entity.shikinDaihyouName2 = entity.daihyoushaNameFirst;
                entity.koushokuName = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(sendDto.politician1GiinShubetsu) + "議員";
                entity.koushokuGenKouho = ShuushiDocV5KoushokuKbn.getLabel(sendDto.politician1GenshokuKouho);
                entity.shikinPrefCode = sendDto.politician1PrefCode;
                entity.shikinPrefName = sendDto.politician1PrefName;
                entity.dantaiPurpose = sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "が唯一保持する資金管理団体としての活動";
            } else {
                entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
                entity.shikinDaihyouName1 = "";
                entity.shikinDaihyouName2 = "";
                entity.koushokuName = "";
                entity.koushokuGenKouho = "";
                entity.kanriDantaiPeriodStart = "";
                entity.kanriDantaiPeriodEnd = "";
                entity.kanriDantaiPeriodRest = "";
            }
            break;
        }

        // Q5.国会議員の現職または候補者を後援または推薦している
        case CNT_COUNTRY_PARLIAMENT_SUPPORT:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;
            copyPoliticiansFromDto(entity, sendDto);
            entity.kokkaiGiinDantaiKbn = 2;
            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.koushokuGenKouho = "";
            disablePurposeEdit = true;
            entity.dantaiPurpose = sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "を推薦・後援する政治活動";
            break;

        // Q6.代表者は地方の首長または地方議会議員の現職である
        case CNT_LOCALITY_PARLIAMENT: {
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;
            clearPoliticians(entity);
            entity.kokkaiGiinDantaiKbn = 0;

            // 一人は指定されているのでいったんクリアした後に再設定
            entity.politician1Name1 = sendDto.politician1Name1;
            entity.politician1Name2 = sendDto.politician1Name2;
            entity.politician1NameKana = sendDto.politician1NameKana;
            entity.politician1GiinShubetsu = sendDto.politician1GiinShubetsu;
            entity.politician1GenshokuKouho = sendDto.politician1GenshokuKouho;
            entity.politician1PrefCode = sendDto.politician1PrefCode;
            entity.politician1PrefName = sendDto.politician1PrefName;
            entity.politician1LocalGovCode = sendDto.politician1LocalGovCode;
            entity.politician1LocalGovName = sendDto.politician1LocalGovName;
            entity.politician1GiinShubetsuString = sendDto.politician1PrefName + sendDto.politician1LocalGovName + "議員";
            entity.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(entity.politician1GenshokuKouho);


            const allName7 = entity.daihyoushaNameLast + "　" + entity.daihyoushaNameFirst;
            disablePurposeEdit = true;
            entity.dantaiPurpose = allName7 + "の政治活動";

            if (sendDto.isFundsManageOrg) {
                entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.ARI;
                entity.shikinDaihyouName1 = entity.daihyoushaNameLast;
                entity.shikinDaihyouName2 = entity.daihyoushaNameFirst;
                entity.koushokuName = sendDto.politician1PrefName + sendDto.politician1LocalGovName + "議員";
                entity.koushokuGenKouho = ShuushiDocV5KoushokuKbn.getLabel(sendDto.politician1GenshokuKouho);
                entity.dantaiPurpose = allName7 + "が唯一保持する資金管理団体としての活動";
                entity.shikinPrefCode = sendDto.politician1PrefCode;
                entity.shikinPrefName = sendDto.politician1PrefName;
                entity.shikinLocalGovCode = sendDto.politician1LocalGovCode;
                entity.shikinLocalGovName = sendDto.politician1LocalGovName;
            } else {
                entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
                entity.shikinDaihyouName1 = "";
                entity.shikinDaihyouName2 = "";
                entity.koushokuName = "";
                entity.koushokuGenKouho = "";
                entity.kanriDantaiPeriodStart = "";
                entity.kanriDantaiPeriodEnd = "";
                entity.kanriDantaiPeriodRest = "";
            }
            break;
        }

        // Q7.地方の首長または地方議会議員の現職または候補者を後援または推薦している
        case CNT_LOCALITY_PARLIAMENT_SUPPORT:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;
            clearPoliticians(entity);
            entity.kokkaiGiinDantaiKbn = 0;

            // 一人は指定されているのでいったんクリアした後に再設定
            entity.politician1Name1 = sendDto.politician1Name1;
            entity.politician1Name2 = sendDto.politician1Name2;
            entity.politician1NameKana = sendDto.politician1NameKana;
            entity.politician1GiinShubetsu = sendDto.politician1GiinShubetsu;
            entity.politician1GenshokuKouho = sendDto.politician1GenshokuKouho;
            entity.politician1PrefCode = sendDto.politician1PrefCode;
            entity.politician1PrefName = sendDto.politician1PrefName;
            entity.politician1LocalGovCode = sendDto.politician1LocalGovCode;
            entity.politician1LocalGovName = sendDto.politician1LocalGovName;
            entity.politician1GiinShubetsuString = sendDto.politician1PrefName + sendDto.politician1LocalGovName + "議員";
            entity.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(entity.politician1GenshokuKouho);

            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.koushokuGenKouho = "";
            entity.shikinPrefCode = "";
            entity.shikinPrefName = "";
            entity.shikinLocalGovCode = "";
            entity.shikinLocalGovName = "";
            entity.kanriDantaiPeriodStart = "";
            entity.kanriDantaiPeriodEnd = "";
            entity.kanriDantaiPeriodRest = "";
            disablePurposeEdit = true;
            entity.dantaiPurpose = sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "を推薦・後援する政治活動";
            break;

        // Q8.パーティの収益(の一部)が政治活動に使われ、かつ収入が10,000,000円である団体である
        case CNT_SPECIAL_PARTY_ORGANIZATION:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;
            clearPoliticians(entity);
            entity.kokkaiGiinDantaiKbn = 0;
            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.kanriDantaiPeriodStart = "";
            entity.kanriDantaiPeriodEnd = "";
            entity.kanriDantaiPeriodRest = "";
            disablePurposeEdit = true;
            entity.dantaiPurpose = "政治活動に寄付を行っているかつ収支が法律の規定以上に大きいパーティの開催";
            break;

        // Q9.議員の後援・推薦はしていないが、政治的主張活動を継続的に行っている
        case CNT_PURPOSE_ORGANIZATION:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;
            clearPoliticians(entity);
            entity.kokkaiGiinDantaiKbn = 0;
            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.kanriDantaiPeriodStart = "";
            entity.kanriDantaiPeriodEnd = "";
            entity.kanriDantaiPeriodRest = "";
            disablePurposeEdit = false;
            entity.dantaiPurpose = "";
            break;

        // Q10.政治団体の支部である
        case CNT_ORGANIZATION_BRANCH:
            entity.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA_SHIBU;
            entity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;
            clearPoliticians(entity);
            entity.kokkaiGiinDantaiKbn = 0;
            entity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            entity.koushokuName = "";
            entity.shikinDaihyouName1 = "";
            entity.shikinDaihyouName2 = "";
            entity.kanriDantaiPeriodStart = "";
            entity.kanriDantaiPeriodEnd = "";
            entity.kanriDantaiPeriodRest = "";
            disablePurposeEdit = true;
            entity.dantaiPurpose = "政治団体支部としての政治活動";
            break;
    }

    return { disablePurposeEdit };
}
