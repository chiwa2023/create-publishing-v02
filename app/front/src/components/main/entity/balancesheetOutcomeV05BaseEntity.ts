import { convertDateText } from "seijishikin-jp-normalize_common-tool";

interface BalancesheetOutcomeV05BaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式区分 */
    youshikiKbn: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: number;

    /** 継続事業コード */
    keizokuJigyouCode: string;

    /** 継続事業名称 */
    keizokuJigyouName: string;

    /** 継続事業種類 */
    keizokuJigyouType: string;

    /** 金額 */
    kingaku: number;

    /** 金額(交付金充当) */
    kingakuKoufukin: number;

    /** 金額(自団体基金充当) */
    kingakuMyFund: number;

    /** 発生日(和暦) */
    accrualDate: string;

    /** 発生日実値(西暦テキスト) */
    accrualDateValueString: string;

    /** 費目 */
    himoku: string;

    /** 項目名称 */
    itemName: string;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者区分 */
    kanrenshaId: number;

    /** 関連者区分 */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;

    /** 関連者住所 */
    kanrenshaAddress: string;

    /** 関連者職業 */
    kanrenshaShokugyou: string;

    /** 編集必須 */
    isEditRequire: boolean;

    /** 関連者選択不可 */
    disableKanrenshaSelect: boolean;

    /** 備考 */
    bikou: string;

    /** 領収書を徴しがたかったフラグ */
    flgRyoushuusho: number;

    /** 交付金に係る支出フラグ */
    flgKouufukin: number;
}

class BalancesheetOutcomeV05BaseEntity implements BalancesheetOutcomeV05BaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式区分 */
    youshikiKbn: number;

    /** 様式枝区分項目 */
    youshikiEdaKbn: number;

    /** 継続事業コード */
    keizokuJigyouCode: string;

    /** 継続事業名称 */
    keizokuJigyouName: string;

    /** 継続事業種類 */
    keizokuJigyouType: string;

    /** 金額 */
    kingaku: number;

    /** 金額(交付金充当) */
    kingakuKoufukin: number;

    /** 金額(自団体基金充当) */
    kingakuMyFund: number;

    /** 発生日(和暦) */
    accrualDate: string;

    /** 発生日実値(西暦テキスト) */
    accrualDateValueString: string;

    /** 費目 */
    himoku: string;

    /** 項目名称 */
    itemName: string;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者区分 */
    kanrenshaId: number;

    /** 関連者区分 */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;

    /** 関連者住所 */
    kanrenshaAddress: string;

    /** 関連者職業 */
    kanrenshaShokugyou: string;

    /** 編集必須 */
    isEditRequire: boolean;

    /** 関連者選択不可 */
    disableKanrenshaSelect: boolean;

    /** 備考 */
    bikou: string;

    /** 領収書を徴しがたかったフラグ */
    flgRyoushuusho: number;

    /** 交付金に係る支出フラグ */
    flgKouufukin: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;
        const INIT_DATE: string = convertDateText(new Date());

        this.tableYear = INIT_NUMBER;
        this.youshikiKbn = INIT_NUMBER;
        this.youshikiEdaKbn = INIT_NUMBER;
        this.keizokuJigyouCode = INIT_STRING;
        this.keizokuJigyouName = INIT_STRING;
        this.keizokuJigyouType = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.kingakuKoufukin = INIT_NUMBER;
        this.kingakuMyFund = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.accrualDateValueString = INIT_DATE;
        this.himoku = INIT_STRING;
        this.itemName = INIT_STRING;
        this.kanrenshaKbn = INIT_NUMBER;
        this.kanrenshaId = INIT_NUMBER;
        this.kanrenshaCode = INIT_STRING
        this.kanrenshaName = INIT_STRING;
        this.kanrenshaAddress = INIT_STRING;
        this.kanrenshaShokugyou = INIT_STRING;
        this.isEditRequire = INIT_BOOLEAN;
        this.disableKanrenshaSelect = true;
        this.bikou = INIT_STRING;
        this.flgRyoushuusho = INIT_NUMBER;
        this.flgKouufukin = INIT_NUMBER;
    }

}

export { type BalancesheetOutcomeV05BaseEntityInterface, BalancesheetOutcomeV05BaseEntity }
