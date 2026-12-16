interface KeizokuJigyouMasterEntityInterface {

    /** 継続事業Id */
    keizokuJigyouId: number;

    /** 継続事業コード */
    keizokuJigyouCode: string;

    /** 継続事業名称 */
    keizokuJigyouName: string;

    /** 継続事業種類 */
    keizokuJigyouType: string;

    /** 金融機関コード */
    orgCode: string;

    /** 店舗コード */
    branchCode: string;

    /** 金融機関名(漢字) */
    orgName: string;

    /** 店舗名(漢字) */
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

}

class KeizokuJigyouMasterEntity implements KeizokuJigyouMasterEntityInterface {


    /** 継続事業Id */
    keizokuJigyouId: number;

    /** 継続事業コード */
    keizokuJigyouCode: string;

    /** 継続事業名称 */
    keizokuJigyouName: string;

    /** 継続事業種類 */
    keizokuJigyouType: string;

    /** 金融機関コード */
    orgCode: string;

    /** 店舗コード */
    branchCode: string;

    /** 金融機関名(漢字) */
    orgName: string;

    /** 店舗名(漢字) */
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

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;

        this.keizokuJigyouId = INIT_NUMBER;
        this.keizokuJigyouCode = INIT_STRING;
        this.keizokuJigyouName = INIT_STRING;
        this.keizokuJigyouType = INIT_STRING;

        this.orgCode = INIT_STRING;
        this.branchCode = INIT_STRING;
        this.orgName = INIT_STRING;
        this.branchName = INIT_STRING;

        this.depositType = 0;
        this.kouzaNo = INIT_STRING;
        this.kouzaNoEda = INIT_STRING;
        this.kouzaNameKana = INIT_STRING;
        this.kouzaNameKanji = INIT_STRING;

    }

}

export { type KeizokuJigyouMasterEntityInterface, KeizokuJigyouMasterEntity }
