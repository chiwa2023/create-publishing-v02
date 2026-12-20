import { FinancialInfoDto, type FinancialInfoDtoInterface } from "../financial_institution/financialInfoDto";

interface SeijidantaiAttributeDtoInterface {

    /** 政治団体属性コード */
    attributeCode: number;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者区分 */
    kanrenshaId: number;

    /** 関連者区分 */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;

    /** 金融機関口座情報 */
    fincailInfoDto: FinancialInfoDtoInterface;
}

class SeijidantaiAttributeDto implements SeijidantaiAttributeDtoInterface {

    /** 政治団体属性コード */
    attributeCode: number;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者区分 */
    kanrenshaId: number;

    /** 関連者区分 */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;

    /** 金融機関口座情報 */
    fincailInfoDto: FinancialInfoDtoInterface;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        
        this.attributeCode = INIT_NUMBER;
        this.kanrenshaKbn = INIT_NUMBER;
        this.kanrenshaId = INIT_NUMBER;
        this.kanrenshaCode = INIT_STRING
        this.kanrenshaName = INIT_STRING;
        this.fincailInfoDto = new FinancialInfoDto();
    }
}

export { SeijidantaiAttributeDto, type SeijidantaiAttributeDtoInterface }
