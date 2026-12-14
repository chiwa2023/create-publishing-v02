export class PaymentCycleKbnConstants {

    /** なし */
    static readonly NO_SET = 0;

    /** 1か月単位 */
    static readonly MONTH = 1;

    /** 半年 */
    static readonly YEAR_HALF = 2;

    /** 1年 */
    static readonly YEAR = 3;

    /** なし */
    static readonly NO_SET_TEXT = "なし";

    /** 1か月単位 */
    static readonly MONTH_TEXT = "1か月";

    /** 半年 */
    static readonly YEAR_HALF_TEXT = "半年";

    /** 1年 */
    static readonly YEAR_TEXT = "1年";


    public static getLabel(keyValue: number): string {

        switch (keyValue) {
            case this.NO_SET:
                return this.NO_SET_TEXT;
            case this.MONTH:
                return this.MONTH_TEXT;
            case this.YEAR_HALF:
                return this.YEAR_HALF_TEXT;
            case this.YEAR:
                return this.YEAR_TEXT;
            default:
                return "";
        }
    }
}
