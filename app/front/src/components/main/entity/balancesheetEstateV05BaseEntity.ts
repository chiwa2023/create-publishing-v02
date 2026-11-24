import { convertDateText } from "seijishikin-jp-normalize_common-tool";

interface BalancesheetEstateV05BaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: string;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 発生日(和暦) */
    accrualDate: string;

    /** 発生日実値(西暦テキスト) */
    accrualDateValueString: string;

    /** 備考 */
    bikou: string;

    /** 編集必須 */
    isEditRequire: boolean;
}

class BalancesheetEstateV05BaseEntity implements BalancesheetEstateV05BaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: string;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 発生日(和暦) */
    accrualDate: string;

    /** 発生日実値(西暦テキスト) */
    accrualDateValueString: string;

    /** 備考 */
    bikou: string;

    /** 編集必須 */
    isEditRequire: boolean;


    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;
        const INIT_DATE: string = convertDateText(new Date());

        this.tableYear = INIT_NUMBER;
        this.youshikiEdaKbn = INIT_STRING;
        this.tekiyou = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.accrualDateValueString = INIT_DATE;
        this.bikou = INIT_STRING;
        this.isEditRequire = INIT_BOOLEAN;

    }
}

export { type BalancesheetEstateV05BaseEntityInterface, BalancesheetEstateV05BaseEntity }
