interface SeijidantaiPublishingSettingBaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式区分 */
    youshikiKbn: number;

    /** 法律表示下限 */
    underLimit: number;

    /** 自団体下限 */
    limitMyself: number;

    /** 行表示種類 */
    viewType: number;

    /** 自団体独自設定採用 */
    isMyselfSetting: boolean;
}

class SeijidantaiPublishingSettingBaseEntity implements SeijidantaiPublishingSettingBaseEntityInterface {

    /** 発生年 */
    tableYear: number;

    /** 様式区分 */
    youshikiKbn: number;

    /** 法律表示下限 */
    underLimit: number;

    /** 自団体下限 */
    limitMyself: number;

    /** 行表示種類 */
    viewType: number;

    /** 自団体独自設定採用 */
    isMyselfSetting: boolean;

    constructor() {

        const INIT_NUMBER: number = 0;

        this.tableYear = INIT_NUMBER;
        this.youshikiKbn = INIT_NUMBER;
        this.underLimit = INIT_NUMBER;
        this.limitMyself = INIT_NUMBER;
        this.viewType = INIT_NUMBER;

        this.isMyselfSetting = false;
    }
}

export { type SeijidantaiPublishingSettingBaseEntityInterface, SeijidantaiPublishingSettingBaseEntity }
