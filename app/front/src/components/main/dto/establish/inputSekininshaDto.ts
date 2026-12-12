import { convertDateText } from "seijishikin-jp-normalize_common-tool";

interface InputSekininshaDtoInterface {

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

    /** 個人の住所 */
    personJuusho: string;

    /** 個人の住所建物 */
    personJuushoTatemono: string;

    /** 個人の郵便番号 */
    personPostalcode: string;

    /** 事務所の電話番号 */
    personTelephon: string;

    /** 生年月日 */
    seinengappi: string;

    /** 生年月日(西暦) */
    seinengappiValueString: string;

    /** 選任月日 */
    appointmentDate: string;

    /** 選任月日(西暦) */
    appointmentDateValueString: string;

}

class InputSekininshaDto implements InputSekininshaDtoInterface {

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

    /** 個人の住所 */
    personJuusho: string;

    /** 個人の住所建物 */
    personJuushoTatemono: string;

    /** 個人の郵便番号 */
    personPostalcode: string;

    /** 事務所の電話番号 */
    personTelephon: string;

    /** 生年月日 */
    seinengappi: string;

    /** 生年月日(西暦) */
    seinengappiValueString: string;

    /** 選任月日 */
    appointmentDate: string;

    /** 選任月日(西暦) */
    appointmentDateValueString: string;

    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;
        const INIT_DATE: string = convertDateText(new Date());

        this.personKanrenshaCode = INIT_STRING;
        this.personNameLast = INIT_STRING;
        this.personNameFirst = INIT_STRING;
        this.personNameLastKana = INIT_STRING;
        this.personNameFirstKana = INIT_STRING;
        this.personJuusho = INIT_STRING;
        this.personJuushoTatemono = INIT_STRING;
        this.personPostalcode = INIT_STRING;
        this.personTelephon = INIT_STRING;
        this.seinengappi = INIT_STRING;
        this.seinengappiValueString = INIT_DATE;
        this.appointmentDate = INIT_STRING;
        this.appointmentDateValueString = INIT_DATE;
    }
}

export { type InputSekininshaDtoInterface, InputSekininshaDto }
