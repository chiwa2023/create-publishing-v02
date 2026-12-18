export class ZenginFormatConstantsDeposit {

    /** 1:普通預金 */
    static readonly ORDINALY = 1;

    /** 2:当座預金 */
    static readonly CURRENT = 2;

    /** 3：納税準備預金 */
    static readonly TAX_RESERVE = 3;

    /** 4:貯蓄預金 */
    static readonly SAVING = 4;

    /** 5：通知預金 */
    static readonly NOTICE = 5;

    /** 6：定期預金 */
    static readonly FIXED = 6;

    /** 7：積立定期預金 */
    static readonly ACCUMULATED_FIXED = 7;

    /** 8：定期積金 */
    static readonly REGULAR = 8;

    /** 9：その他 */
    static readonly OtHER = 9;

    /** 1:普通預金 */
    static readonly ORDINALY_TEXT = "普通預金";

    /** 2:当座預金 */
    static readonly CURRENT_TEXT = "当座預金";

    /** 3：納税準備預金 */
    static readonly TAX_RESERVE_TEXT = "納税準備預金";

    /** 4:貯蓄預金 */
    static readonly SAVING_TEXT = "貯蓄預金";

    /** 5：通知預金 */
    static readonly NOTICE_TEXT = "通知預金";

    /** 6：定期預金 */
    static readonly FIXED_TEXT = "定期預金";

    /** 7：積立定期預金 */
    static readonly ACCUMULATED_FIXED_TEXT = "積立定期預金";

    /** 8：定期積金 */
    static readonly REGULAR_TEXT = "定期積金";

    /** 9：その他 */
    static readonly OtHER_TEXT = "その他";


    public static getLabel(keyValue: number): string {

        switch (keyValue) {
            // 1:普通預金
            case ZenginFormatConstantsDeposit.ORDINALY:
                return ZenginFormatConstantsDeposit.ORDINALY_TEXT;
            // 2:当座預金
            case ZenginFormatConstantsDeposit.CURRENT:
                return ZenginFormatConstantsDeposit.CURRENT_TEXT;
            // 3：納税準備預金
            case ZenginFormatConstantsDeposit.TAX_RESERVE:
                return ZenginFormatConstantsDeposit.TAX_RESERVE_TEXT;
            // 4:貯蓄預金
            case ZenginFormatConstantsDeposit.SAVING:
                return ZenginFormatConstantsDeposit.SAVING_TEXT;
            // 5：通知預金
            case ZenginFormatConstantsDeposit.NOTICE:
                return ZenginFormatConstantsDeposit.NOTICE_TEXT;
            // 6：定期預金
            case ZenginFormatConstantsDeposit.FIXED:
                return ZenginFormatConstantsDeposit.FIXED_TEXT;
            // 7：積立定期預金
            case ZenginFormatConstantsDeposit.ACCUMULATED_FIXED:
                return ZenginFormatConstantsDeposit.ACCUMULATED_FIXED_TEXT;
            // 8：定期積金
            case ZenginFormatConstantsDeposit.REGULAR:
                return ZenginFormatConstantsDeposit.REGULAR_TEXT;
            // 9：その他
            case ZenginFormatConstantsDeposit.OtHER:
                return ZenginFormatConstantsDeposit.OtHER_TEXT;
            default:
                return "";
        }
    }
}
