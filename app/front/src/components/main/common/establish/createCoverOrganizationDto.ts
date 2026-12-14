import { Sheet070100CoverOrganizationDto, type Sheet070100CoverOrganizationDtoInterface } from 'seijishikin-jp-normalize';
import type { SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity';

/**
 * 政治団体マスタEntityから収支報告書表紙（様式7その1）用Dtoを生成する
 * @param entity 政治団体マスタEntity
 * @returns 収支報告書表紙Dto
 */
export default function createCoverOrganizationDto(entity: SeijidantaiMasterEntityInterface): Sheet070100CoverOrganizationDtoInterface {
    const editDto: Sheet070100CoverOrganizationDtoInterface = new Sheet070100CoverOrganizationDto();

    editDto.dantaiNameKana = entity.dantaiNameKana;
    editDto.dantaiName01 = entity.dantaiName01;

    editDto.jimushoJusho = entity.jimushoJusho;
    editDto.jimushoJushoTatemono = entity.jimushoJushoTatemono;

    editDto.daihyoushaNameLast = entity.daihyoushaNameLast;
    editDto.daihyoushaNameFirst = entity.daihyoushaNameFirst;
    editDto.kaikeiSekinnshaNameLast = entity.kaikeiSekinnshaNameLast;
    editDto.kaikeiSekinnshaNameFirst = entity.kaikeiSekinnshaNameFirst;

    // 事務担当者
    editDto.jimuTantousha1NameLast = entity.jimuTantousha1NameLast;
    editDto.jimuTantousha1NameFirst = entity.jimuTantousha1NameFirst;
    editDto.jimuTantousha1Tel = entity.jimuTantousha1Telephon;
    editDto.jimuTantousha2NameLast = entity.jimuTantousha2NameLast;
    editDto.jimuTantousha2NameFirst = entity.jimuTantousha2NameFirst;
    editDto.jimuTantousha2Tel = entity.jimuTantousha2Tel;
    editDto.jimuTantousha3NameLast = entity.jimuTantousha3NameLast;
    editDto.jimuTantousha3NameFirst = entity.jimuTantousha3NameFirst;
    editDto.jimuTantousha3Tel = entity.jimuTantousha3Tel;

    editDto.dantaiKbn = entity.dantaiKbn;
    editDto.katsudouKuikiKbn = entity.katsudouKuikiKbn;
    // TODO 国会議員団体区分
    // 0…未選択
    // 1…1項団体
    // 2…2項団体
    // 3…双方に該当
    editDto.kokkaiGiinDantaiKbn = entity.kokkaiGiinDantaiKbn;

    // 資金管理団体
    editDto.umuShikinKanrenDantai = entity.umuShikinKanrenDantai;
    editDto.koushokuName = entity.koushokuName;
    editDto.koushokuGenKouho = entity.koushokuGenKouho;
    editDto.shikinDaihyouName1 = entity.shikinDaihyouName1;
    editDto.shikinDaihyouName2 = entity.shikinDaihyouName2;
    editDto.kanriDantaiPeriodEnd = entity.kanriDantaiPeriodEnd;
    editDto.kanriDantaiPeriodStart = entity.kanriDantaiPeriodStart;
    editDto.kanriDantaiPeriodRest = entity.kanriDantaiPeriodRest;

    // 19条7項団体
    if (0 < entity.kokkaiGiinDantaiKbn) {
        editDto.kokkaiGiin1GenKouho = entity.politician1GenshokuKouhoString;
        editDto.kokkaiGiin1NameLast = entity.politician1Name1;
        editDto.kokkaiGiin1NameFirst = entity.politician1Name2;
        editDto.kokkaiGiin1ShuuSan = entity.politician1GiinShubetsuString;
        editDto.kokkaiGiin2GenKouho = entity.politician2GenshokuKouhoString;
        editDto.kokkaiGiin2NameLast = entity.politician2Name1;
        editDto.kokkaiGiin2NameFirst = entity.politician2Name2;
        editDto.kokkaiGiin2ShuuSan = entity.politician2GiinShubetsuString;
        editDto.kokkaiGiin3GenKouho = entity.politician3GenshokuKouhoString;
        editDto.kokkaiGiin3NameLast = entity.politician3Name1;
        editDto.kokkaiGiin3NameFirst = entity.politician3Name2;
        editDto.kokkaiGiin3ShuuSan = entity.politician3GiinShubetsuString;
        editDto.giinDantantaiTokureiPeriodEnd = entity.giinDantantaiTokureiPeriodEnd;
        editDto.giinDantantaiTokureiPeriodStart = entity.giinDantantaiTokureiPeriodStart;
        editDto.giinDantantaiTokureiPeriodRest = entity.giinDantantaiTokureiPeriodRest;
    }

    return editDto;
}
