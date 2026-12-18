import { FinancialOrgDto, type FinancialOrgDtoInterface } from "./financialOrgDto";

interface FinancialInfoDtoInterface extends FinancialOrgDtoInterface {

    /** 口座種別 */
    depositType: number;

    /** 口座番号 */
    kouzaNo: string;

    /** 口座番号枝番 */
    kouzaNoEda: string;

    /** 口座名義人カナ */
    kouzaNameKana: string;

    /** 口座名義人漢字 */
    kouzaNameKanji: string;
}

class FinancialInfoDto extends FinancialOrgDto
    implements FinancialInfoDtoInterface {

    /** 口座種別 */
    depositType: number;

    /** 口座番号 */
    kouzaNo: string;

    /** 口座番号枝番 */
    kouzaNoEda: string;

    /** 口座名義人カナ */
    kouzaNameKana: string;

    /** 口座名義人漢字 */
    kouzaNameKanji: string;


    constructor() {
        super();
        const INIT_STRING: string = "";

        this.depositType = 0;
        this.kouzaNo = INIT_STRING;
        this.kouzaNoEda = INIT_STRING;
        this.kouzaNameKana = INIT_STRING;
        this.kouzaNameKanji = INIT_STRING;
    }
}

export { type FinancialInfoDtoInterface, FinancialInfoDto }
