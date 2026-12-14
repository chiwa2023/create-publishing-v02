import {
    KanrenshaSeijidantaiDto,
    type KanrenshaSeijidantaiDtoInterface,
    type InputOrgNameDtoInterface,
    type InputAddressDtoInterface,
    type InputAccessDtoInterface
} from 'seijishikin-jp-normalize_common-tool';
import type { SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity';

/**
 * 政治団体マスタEntityおよび各入力Dtoから関連者政治団体Dtoを生成する
 * @param entity 政治団体マスタEntity
 * @param orgNameDto 団体名称入力Dto
 * @param orgAddressDto 団体住所入力Dto
 * @param orgAccessDto 団体アクセス情報入力Dto
 * @returns 関連者政治団体Dto
 */
export default function createKanrenshaSeijidantaiDto(
    entity: SeijidantaiMasterEntityInterface,
    orgNameDto: InputOrgNameDtoInterface,
    orgAddressDto: InputAddressDtoInterface,
    orgAccessDto: InputAccessDtoInterface
): KanrenshaSeijidantaiDtoInterface {
    const kanrenshaDto: KanrenshaSeijidantaiDtoInterface = new KanrenshaSeijidantaiDto();
    kanrenshaDto.inputOrgNameDto = orgNameDto;
    kanrenshaDto.inputAccessDto = orgAccessDto;
    kanrenshaDto.inputAddressDto = orgAddressDto;
    // 代表者と会計責任者はpropertyの複写でOK
    kanrenshaDto.orgDelegateLeastDto.personKanrenshaCode = entity.daihyoushaKanrenshaCode;
    kanrenshaDto.orgDelegateLeastDto.personName = entity.daihyoushaNameLast + entity.daihyoushaNameFirst;
    kanrenshaDto.accounrMgrLeastDto.personKanrenshaCode = entity.kaikeiSekinnshaKanrenshaCode;
    kanrenshaDto.accounrMgrLeastDto.personName = entity.kaikeiSekinnshaNameLast + entity.kaikeiSekinnshaNameFirst;
    // 政治団体のその他の属性は2件のみ
    kanrenshaDto.poliOrgNo = entity.poliOrgNo;
    kanrenshaDto.dantaiKbn = entity.dantaiKbn;

    return kanrenshaDto;
}
