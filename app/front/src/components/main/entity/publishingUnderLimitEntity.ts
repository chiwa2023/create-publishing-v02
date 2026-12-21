interface PublishingUnderLimitEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式区分 */
    youshikiKbn: number;

    /** 法律表示下限 */
    underLimit: number;

}

class PublishingUnderLimitEntity implements PublishingUnderLimitEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式区分 */
    youshikiKbn: number;

    /** 法律表示下限 */
    underLimit: number;

    constructor() {
        const INIT_NUMBER: number = 0;

        this.tableYear = INIT_NUMBER;
        this.youshikiKbn = INIT_NUMBER;
        this.underLimit = INIT_NUMBER;
    }
}

export { type PublishingUnderLimitEntityInterface, PublishingUnderLimitEntity };