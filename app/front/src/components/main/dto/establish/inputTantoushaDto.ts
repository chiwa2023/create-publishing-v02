interface InputTantoushaDtoInterface {

    /** 関連者個人コード */
    personKanrenshaCode: string;

    /** 個人の姓 */
    personNameLast: string;

    /** 個人の名 */
    personNameFirst: string;

    /** 個人の姓かな */
    personNameLastKana: string;

    /** 個人の名かな */
    personNameFirstKana: string;

    /** 電話番号1 */
    phon1: string;
    /** 電話番号2 */
    phon2: string;
    /** 電話番号3 */
    phon3: string;
}

class InputTantoushaDto implements InputTantoushaDtoInterface {

    /** 関連者個人コード */
    personKanrenshaCode: string;

    /** 個人の姓 */
    personNameLast: string;

    /** 個人の名 */
    personNameFirst: string;

    /** 個人の姓かな */
    personNameLastKana: string;

    /** 個人の名かな */
    personNameFirstKana: string;

    /** 電話番号1 */
    phon1: string;
    /** 電話番号2 */
    phon2: string;
    /** 電話番号3 */
    phon3: string;

    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;

        this.personKanrenshaCode = INIT_STRING;
        this.personNameLast = INIT_STRING;
        this.personNameFirst = INIT_STRING;
        this.personNameLastKana = INIT_STRING;
        this.personNameFirstKana = INIT_STRING;
        this.phon1 = INIT_STRING;
        this.phon2 = INIT_STRING;
        this.phon3 = INIT_STRING;
    }
}

export { type InputTantoushaDtoInterface, InputTantoushaDto }
