interface FinancialOrgDtoInterface {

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
}

class FinancialOrgDto implements FinancialOrgDtoInterface {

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

    constructor() {

        const INIT_STRING: string = "";

        this.financialOrgId = 0;
        this.orgCode = INIT_STRING;
        this.branchCode = INIT_STRING;
        this.orgNameKana = INIT_STRING;
        this.orgName = INIT_STRING;
        this.branchNameKana = INIT_STRING;
        this.branchName = INIT_STRING;
    }
}

export { type FinancialOrgDtoInterface, FinancialOrgDto }
