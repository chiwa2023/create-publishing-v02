
interface BalancesheetRealEstateV05BaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: string;

    /** 摘要 */
    tekiyou: string;

    /** 用途 */
    youto: string;

    /** 使用者と代表者との関係 */
    kankeiShiyousha: string;

    /** 使用の用途 */
    shiyouYouto: string;

    /** 使用面積 */
    shiyouMenseki: string;

    /** 金額 */
    kingaku: number;

    /** 編集必須 */
    isEditRequire: boolean;

}

class BalancesheetRealEstateV05BaseEntity implements BalancesheetRealEstateV05BaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: string;

    /** 摘要 */
    tekiyou: string;

    /** 用途 */
    youto: string;

    /** 使用者と代表者との関係 */
    kankeiShiyousha: string;

    /** 使用の用途 */
    shiyouYouto: string;

    /** 使用面積 */
    shiyouMenseki: string;

    /** 金額 */
    kingaku: number;

    /** 編集必須 */
    isEditRequire: boolean;


    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;

        this.tableYear = INIT_NUMBER;
        this.youshikiEdaKbn = INIT_STRING;
        this.tekiyou = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.youto = INIT_STRING;
        this.kankeiShiyousha = INIT_STRING;
        this.shiyouYouto = INIT_STRING;
        this.shiyouMenseki = INIT_STRING;
        this.isEditRequire = INIT_BOOLEAN;
    }
}

export { type BalancesheetRealEstateV05BaseEntityInterface, BalancesheetRealEstateV05BaseEntity }
