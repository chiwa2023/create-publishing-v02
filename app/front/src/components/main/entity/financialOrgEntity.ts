interface FinancialOrgEntityInterface {
    /** テーブルId */
    financialOrgId: number;

    /** 金融機関コード */
    orgCode: string;

    /** 店舗コード */
    branchCode: string;

    /** 金融機関名(カナ) */
    orgNameKana: string;

    /** 金融機関名(漢字) */
    orgName: string;

    /** 店舗名(カナ) */
    branchNameKana: string;

    /** 店舗名(漢字) */
    branchName: string;

    /** 郵便番号 */
    postalcode: string;

    /** 店舗所在地 */
    address: string;

    /** 電話番号 */
    telephone: string;

    /** 手形交換所番号 */
    billExchangeNumber: string;

    /** 並びコード */
    orderCode: string;

    /** 内国為替制度加盟*/
    flgNaikokuKawase: string;

}

class FinancialOrgEntity implements FinancialOrgEntityInterface {

    /** テーブルId */
    financialOrgId: number;

    /** 金融機関コード */
    orgCode: string;

    /** 店舗コード */
    branchCode: string;

    /** 金融機関名(カナ) */
    orgNameKana: string;

    /** 金融機関名(漢字) */
    orgName: string;

    /** 店舗名(カナ) */
    branchNameKana: string;

    /** 店舗名(漢字) */
    branchName: string;

    /** 郵便番号 */
    postalcode: string;

    /** 店舗所在地 */
    address: string;

    /** 電話番号 */
    telephone: string;

    /** 手形交換所番号 */
    billExchangeNumber: string;

    /** 並びコード */
    orderCode: string;

    /** 内国為替制度加盟*/
    flgNaikokuKawase: string;

    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.financialOrgId = INIT_NUMBER;
        this.orgCode = INIT_STRING;
        this.branchCode = INIT_STRING;
        this.orgNameKana = INIT_STRING;
        this.orgName = INIT_STRING;
        this.branchNameKana = INIT_STRING
        this.branchName = INIT_STRING;
        this.postalcode = INIT_STRING;
        this.address = INIT_STRING;
        this.telephone = INIT_STRING;
        this.billExchangeNumber = INIT_STRING;
        this.orderCode = INIT_STRING;
        this.flgNaikokuKawase = INIT_STRING;
    }

}

export { type FinancialOrgEntityInterface, FinancialOrgEntity }
