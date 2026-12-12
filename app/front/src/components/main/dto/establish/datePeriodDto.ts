interface DatePeriodDtoInterface {

    /** 開始日 */
    dateStart: string;

    /** 終了日 */
    dateEnd: string;

}

class DatePeriodDto implements DatePeriodDtoInterface {

    /** 開始日 */
    dateStart: string;

    /** 終了日 */
    dateEnd: string;

    constructor() {
        const INIT_STRING: string = "";
        this.dateStart = INIT_STRING;
        this.dateEnd = INIT_STRING;
    }
}

export { type DatePeriodDtoInterface, DatePeriodDto }
