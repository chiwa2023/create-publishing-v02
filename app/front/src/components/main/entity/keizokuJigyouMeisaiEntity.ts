import { convertDateText } from "seijishikin-jp-normalize_common-tool";

interface KeizokuJigyouMeisaiEntityInterface {

    /** テーブルId */
    KeizokuJigyouMeisaiId: number;

    /** 継続事業明細コード */
    KeizokuJigyouMeisaiCode: number;

    /** 発生年 */
    tableYear: number;

    /** 継続事業Id */
    jigyouId: number;

    /** 継続事業コード */
    jigyouCode: string;

    /** 継続事業名称 */
    jigyouName: string;

    /** 継続事業種類 */
    jigyouType: string;

    /** 様式区分 */
    youshikiKbn: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: number;

    /** 入出金区分 */
    nyuushukkinKbn: number;

    /** 収入金額 */
    kingakuIncome: number;

    /** 支出金額 */
    kingakuOutcome: number;

    /** 発生日実値(西暦テキスト) */
    accrualDateValueString: string;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者区分 */
    kanrenshaId: number;

    /** 関連者区分 */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;
}

class KeizokuJigyouMeisaiEntity implements KeizokuJigyouMeisaiEntityInterface {

    /** テーブルId */
    KeizokuJigyouMeisaiId: number;

    /** 継続事業明細コード */
    KeizokuJigyouMeisaiCode: number;

    /** 発生年 */
    tableYear: number;

    /** 継続事業Id */
    jigyouId: number;

    /** 継続事業コード */
    jigyouCode: string;

    /** 継続事業名称 */
    jigyouName: string;

    /** 継続事業種類 */
    jigyouType: string;

    /** 様式区分 */
    youshikiKbn: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: number;

    /** 入出金区分 */
    nyuushukkinKbn: number;

    /** 収入金額 */
    kingakuIncome: number;

    /** 支出金額 */
    kingakuOutcome: number;

    /** 発生日実値(西暦テキスト) */
    accrualDateValueString: string;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者区分 */
    kanrenshaId: number;

    /** 関連者区分 */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;
        const INIT_DATE: string = convertDateText(new Date());

        this.KeizokuJigyouMeisaiId = INIT_NUMBER;
        this.KeizokuJigyouMeisaiCode = INIT_NUMBER;
        this.tableYear = INIT_NUMBER;
        this.jigyouId = INIT_NUMBER;
        this.jigyouCode = INIT_STRING;
        this.jigyouName = INIT_STRING;
        this.jigyouType = INIT_STRING;
        this.youshikiKbn = INIT_NUMBER;
        this.youshikiEdaKbn = INIT_NUMBER;
        this.nyuushukkinKbn = INIT_NUMBER;
        this.kingakuIncome = INIT_NUMBER;
        this.kingakuOutcome = INIT_NUMBER;
        this.accrualDateValueString = INIT_STRING;
        this.kanrenshaKbn = INIT_NUMBER;
        this.kanrenshaId = INIT_NUMBER;
        this.kanrenshaCode = INIT_STRING
        this.kanrenshaName = INIT_STRING;
    }
}

export { type KeizokuJigyouMeisaiEntityInterface, KeizokuJigyouMeisaiEntity }
