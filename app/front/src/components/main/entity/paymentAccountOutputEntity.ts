import { convertDateText } from "seijishikin-jp-normalize_common-tool";

interface PaymentAccountOutputEntityInterface {

    /** 支出処理Id */
    paymentAccountOutputId: number;

    /** 支出処理コード */
    paymentAccountOutputCode: number;

    /** 処理日 */
    processingDate: string;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者Id */
    kanrenshaId: number;

    /** 関連者コード */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;

    /** 関連者住所 */
    kanrenshaAddress: string;

    /** 関連者職業 */
    kanrenshaShokugyou: string;

    /** 用途様式区分 */
    youshikiKbn: number;

    /** 用途様式枝区分 */
    youshikiEdaKbn: number;

    /** 金額 */
    kingaku: number;

    /** 金融機関テーブルId */
    financialOrgId: number;

    /** 金融機関コード */
    orgCode: string;

    /** 支店コード */
    branchCode: string;

    /** 金融機関名(カナ) */
    orgNameKana: string;

    /** 金融機関名(漢字) */
    orgName: string;

    /** 支店名(カナ) */
    branchNameKana: string;

    /** 支店名(漢字) */
    branchName: string;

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

    /** 編集必須 */
    isEditRequire: boolean;
}

class PaymentAccountOutputEntity implements PaymentAccountOutputEntityInterface {

    /** 支出処理Id */
    paymentAccountOutputId: number;

    /** 支出処理コード */
    paymentAccountOutputCode: number;



    /** 処理日 */
    processingDate: string;

    /** 関連者区分 */
    kanrenshaKbn: number;

    /** 関連者Id */
    kanrenshaId: number;

    /** 関連者コード */
    kanrenshaCode: string;

    /** 関連者名称 */
    kanrenshaName: string;

    /** 関連者住所 */
    kanrenshaAddress: string;

    /** 関連者職業 */
    kanrenshaShokugyou: string;

    /** 用途様式区分 */
    youshikiKbn: number;

    /** 用途様式枝区分 */
    youshikiEdaKbn: number;

    /** 金額 */
    kingaku: number;

    /** 金融機関テーブルId */
    financialOrgId: number;

    /** 金融機関コード */
    orgCode: string;

    /** 支店コード */
    branchCode: string;

    /** 金融機関名(カナ) */
    orgNameKana: string;

    /** 金融機関名(漢字) */
    orgName: string;

    /** 支店名(カナ) */
    branchNameKana: string;

    /** 支店名(漢字) */
    branchName: string;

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

    /** 編集必須 */
    isEditRequire: boolean;

    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;
        const INIT_DATE: string = convertDateText(new Date());

        this.paymentAccountOutputId = INIT_NUMBER;
        this.paymentAccountOutputCode = INIT_NUMBER;
        this.processingDate = INIT_DATE;

        this.kanrenshaKbn = INIT_NUMBER;
        this.kanrenshaId = INIT_NUMBER;
        this.kanrenshaCode = INIT_STRING;
        this.kanrenshaName = INIT_STRING;
        this.kanrenshaAddress = INIT_STRING;
        this.kanrenshaShokugyou = INIT_STRING;

        this.youshikiKbn = INIT_NUMBER;
        this.youshikiEdaKbn = INIT_NUMBER;
        this.kingaku = INIT_NUMBER;

        this.financialOrgId = INIT_NUMBER;
        this.orgCode = INIT_STRING;
        this.branchCode = INIT_STRING;
        this.orgNameKana = INIT_STRING;
        this.orgName = INIT_STRING;
        this.branchNameKana = INIT_STRING;
        this.branchName = INIT_STRING;

        this.depositType = INIT_NUMBER;
        this.kouzaNo = INIT_STRING;
        this.kouzaNoEda = INIT_STRING;
        this.kouzaNameKana = INIT_STRING;
        this.kouzaNameKanji = INIT_STRING;

        this.isEditRequire = INIT_BOOLEAN;
    }
}

export { type PaymentAccountOutputEntityInterface, PaymentAccountOutputEntity }
