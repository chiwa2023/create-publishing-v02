export default class RoutePathConstants {

    /** ドメイン */
    static readonly DOMAIN: string = import.meta.env.VITE_API_DOMAIN;

    /** ベース */
    static readonly BASE_PATH: string = "";

    /** ログインページ */
    static readonly PAGE_LOGIN: string = this.BASE_PATH + "/";

    /** ログアウトページ */
    static readonly PAGE_LOGOUT: string = this.BASE_PATH + "/logout";

    /** 仮メニュー */
    static readonly PAGE_MENU_TEMP: string = this.BASE_PATH + "/menu-temp";

    // /** 開発台紙 */
    static readonly PAGE_COMPONENT: string = this.BASE_PATH + "/component";


    /** 書証アップロード */
    static readonly PAGE_UPLOAD_CSV: string = this.BASE_PATH + "/upload-csv";
    static readonly PAGE_UPLOAD_OTHER: string = this.BASE_PATH + "/upload-other";

    /** 収支報告書編集(v05) */
    static readonly PAGE_EDIT_BALANCESHEET_V05: string = this.BASE_PATH + "/edit-balancesheet-v05";

    /** アップロード済仕訳(v05) */
    static readonly PAGE_JOURNAL_V05: string = this.BASE_PATH + "/journal-v05";

    /** 政治資金収支報告書様式区分3V05View */
    static readonly PAGE_SHUUSHI_V05_01: string = this.BASE_PATH + "/view-shushi-v05-youshiki01";
    static readonly PAGE_SHUUSHI_V05_02: string = this.BASE_PATH + "/view-shushi-v05-youshiki02";
    static readonly PAGE_SHUUSHI_V05_03: string = this.BASE_PATH + "/view-shushi-v05-youshiki03";
    static readonly PAGE_SHUUSHI_V05_04: string = this.BASE_PATH + "/view-shushi-v05-youshiki04";
    static readonly PAGE_SHUUSHI_V05_05: string = this.BASE_PATH + "/view-shushi-v05-youshiki05";
    static readonly PAGE_SHUUSHI_V05_06: string = this.BASE_PATH + "/view-shushi-v05-youshiki06";
    static readonly PAGE_SHUUSHI_V05_0701: string = this.BASE_PATH + "/view-shushi-v05-youshiki0701";
    static readonly PAGE_SHUUSHI_V05_0702: string = this.BASE_PATH + "/view-shushi-v05-youshiki0702";
    static readonly PAGE_SHUUSHI_V05_0703: string = this.BASE_PATH + "/view-shushi-v05-youshiki0703";
    static readonly PAGE_SHUUSHI_V05_0801: string = this.BASE_PATH + "/view-shushi-v05-youshiki0801";
    static readonly PAGE_SHUUSHI_V05_0802: string = this.BASE_PATH + "/view-shushi-v05-youshiki0802";
    static readonly PAGE_SHUUSHI_V05_0803: string = this.BASE_PATH + "/view-shushi-v05-youshiki0803";
    static readonly PAGE_SHUUSHI_V05_09: string = this.BASE_PATH + "/view-shushi-v05-youshiki09";
    static readonly PAGE_SHUUSHI_V05_10: string = this.BASE_PATH + "/view-shushi-v05-youshiki10";
    static readonly PAGE_SHUUSHI_V05_1101: string = this.BASE_PATH + "/view-shushi-v05-youshiki1101";
    static readonly PAGE_SHUUSHI_V05_1102: string = this.BASE_PATH + "/view-shushi-v05-youshiki1102";
    static readonly PAGE_SHUUSHI_V05_1103: string = this.BASE_PATH + "/view-shushi-v05-youshiki1103";
    static readonly PAGE_SHUUSHI_V05_1201: string = this.BASE_PATH + "/view-shushi-v05-youshiki1201";
    static readonly PAGE_SHUUSHI_V05_1202: string = this.BASE_PATH + "/view-shushi-v05-youshiki1202";
    static readonly PAGE_SHUUSHI_V05_1203: string = this.BASE_PATH + "/view-shushi-v05-youshiki1203";
    static readonly PAGE_SHUUSHI_V05_13: string = this.BASE_PATH + "/view-shushi-v05-youshiki13";
    static readonly PAGE_SHUUSHI_V05_1401: string = this.BASE_PATH + "/view-shushi-v05-youshiki1401";
    static readonly PAGE_SHUUSHI_V05_1402: string = this.BASE_PATH + "/view-shushi-v05-youshiki1402";
    static readonly PAGE_SHUUSHI_V05_1403: string = this.BASE_PATH + "/view-shushi-v05-youshiki1403";
    static readonly PAGE_SHUUSHI_V05_1501: string = this.BASE_PATH + "/view-shushi-v05-youshiki1501";
    static readonly PAGE_SHUUSHI_V05_1502: string = this.BASE_PATH + "/view-shushi-v05-youshiki1502";
    static readonly PAGE_SHUUSHI_V05_1503: string = this.BASE_PATH + "/view-shushi-v05-youshiki1503";
    static readonly PAGE_SHUUSHI_V05_1504: string = this.BASE_PATH + "/view-shushi-v05-youshiki1504";
    static readonly PAGE_SHUUSHI_V05_1505: string = this.BASE_PATH + "/view-shushi-v05-youshiki1505";
    static readonly PAGE_SHUUSHI_V05_1506: string = this.BASE_PATH + "/view-shushi-v05-youshiki1506";
    static readonly PAGE_SHUUSHI_V05_1507: string = this.BASE_PATH + "/view-shushi-v05-youshiki1507";
    static readonly PAGE_SHUUSHI_V05_1508: string = this.BASE_PATH + "/view-shushi-v05-youshiki1508";
    static readonly PAGE_SHUUSHI_V05_1509: string = this.BASE_PATH + "/view-shushi-v05-youshiki1509";
    static readonly PAGE_SHUUSHI_V05_16: string = this.BASE_PATH + "/view-shushi-v05-youshiki16";
    static readonly PAGE_SHUUSHI_V05_17: string = this.BASE_PATH + "/view-shushi-v05-youshiki17";
    static readonly PAGE_SHUUSHI_V05_1801: string = this.BASE_PATH + "/view-shushi-v05-youshiki1801";
    static readonly PAGE_SHUUSHI_V05_1802: string = this.BASE_PATH + "/view-shushi-v05-youshiki1802";
    static readonly PAGE_SHUUSHI_V05_1803: string = this.BASE_PATH + "/view-shushi-v05-youshiki1803";
    static readonly PAGE_SHUUSHI_V05_1804: string = this.BASE_PATH + "/view-shushi-v05-youshiki1804";
    static readonly PAGE_SHUUSHI_V05_1805: string = this.BASE_PATH + "/view-shushi-v05-youshiki1805";
    static readonly PAGE_SHUUSHI_V05_1806: string = this.BASE_PATH + "/view-shushi-v05-youshiki1806";
    static readonly PAGE_SHUUSHI_V05_1807: string = this.BASE_PATH + "/view-shushi-v05-youshiki1807";
    static readonly PAGE_SHUUSHI_V05_1808: string = this.BASE_PATH + "/view-shushi-v05-youshiki1808";
    static readonly PAGE_SHUUSHI_V05_1809: string = this.BASE_PATH + "/view-shushi-v05-youshiki1809";
    static readonly PAGE_SHUUSHI_V05_1810: string = this.BASE_PATH + "/view-shushi-v05-youshiki1810";
    static readonly PAGE_SHUUSHI_V05_1811: string = this.BASE_PATH + "/view-shushi-v05-youshiki1811";
    static readonly PAGE_SHUUSHI_V05_1812: string = this.BASE_PATH + "/view-shushi-v05-youshiki1812";
    static readonly PAGE_SHUUSHI_V05_19: string = this.BASE_PATH + "/view-shushi-v05-youshiki19";
    static readonly PAGE_SHUUSHI_V05_20: string = this.BASE_PATH + "/view-shushi-v05-youshiki20";

    /** 政党交付金使途報告書紙形式プレビュー */
    static readonly PAGE_SHITO_V05_1401: string = this.BASE_PATH + "/view-shito-v05-1401";
    static readonly PAGE_SHITO_V05_1402: string = this.BASE_PATH + "/view-shito-v05-1402";
    static readonly PAGE_SHITO_V05_1403: string = this.BASE_PATH + "/view-shito-v05-1403";
    static readonly PAGE_SHITO_V05_1501: string = this.BASE_PATH + "/view-shito-v05-1501";
    static readonly PAGE_SHITO_V05_1502: string = this.BASE_PATH + "/view-shito-v05-1502";
    static readonly PAGE_SHITO_V05_1503: string = this.BASE_PATH + "/view-shito-v05-1503";
    static readonly PAGE_SHITO_V05_1504: string = this.BASE_PATH + "/view-shito-v05-1504";
    static readonly PAGE_SHITO_V05_1505: string = this.BASE_PATH + "/view-shito-v05-1505";
    static readonly PAGE_SHITO_V05_1506: string = this.BASE_PATH + "/view-shito-v05-1506";
    static readonly PAGE_SHITO_V05_1507: string = this.BASE_PATH + "/view-shito-v05-1507";
    static readonly PAGE_SHITO_V05_1508: string = this.BASE_PATH + "/view-shito-v05-1508";
    static readonly PAGE_SHITO_V05_1509: string = this.BASE_PATH + "/view-shito-v05-1509";
    static readonly PAGE_SHITO_V05_1600: string = this.BASE_PATH + "/view-shito-v05-1601";


    /** 団体設立 */
    static readonly PAGE_ESTABLISH_SEIJIDANTAI: string = this.BASE_PATH + "/establish-seijidantai";
    /** 団体編集 */
    static readonly PAGE_EDIT_SEIJIDANTAI: string = this.BASE_PATH + "/edit-seijidantai";
    static readonly PAGE_SEIJIDANTAI_SETSURITSUTODOKE: string = this.BASE_PATH + "/view-setsuritsu-todoke";
    static readonly PAGE_SEIJIDANTAI_DANTAI_KIYAKU: string = this.BASE_PATH + "/view-dantai-kiyaku";
    static readonly PAGE_SEIJIDANTAI_IDOUTODOKE: string = this.BASE_PATH + "/view-idoutodoke";


    /** 関連者追加属性 */
    static readonly PAGE_EDIT_KANRENSHA_ATTRIBUTE: string = this.BASE_PATH + "/edit-kanrensha-attribute";
    /** 自団体追加属性 */
    static readonly PAGE_EDIT_SEIJIDANTAI_ATTRIBUTE: string = this.BASE_PATH + "/edit-seijidantai-attribute";

    /** 自団体表示下限 */
    static readonly PAGE_EDIT_SEIJIDANTAI_PUBLISHING_SETTING: string = this.BASE_PATH + "/edit-seijidantai-publishing-setting";

    /** 全体表示下限 */
    static readonly PAGE_UPDATE_PUBLISH_KAGEN: string = this.BASE_PATH + "/update-publish-limit";

    /** 継続事業明細編集 */
    static readonly PAGE_UPDATE_KEIZOKU_MEISAI: string = this.BASE_PATH + "/update-keizoku-jigyou-meisei";

    /** 継続事業マスタ修正 */
    static readonly PAGE_EDIT_KEIZOKU_MASTER: string = this.BASE_PATH + "/edit-keizoku-jigyou-master";
    static readonly PAGE_EDIT_KEIZOKU_MEISAII: string = this.BASE_PATH + "/edit-keizoku-jigyou-meisai";

    /** 支出処理補助 */
    static readonly PAGE_PAYMENT_SUPPORT: string = this.BASE_PATH + "/payment-support";



    /** 金融機関マスタ */
    static readonly PAGE_EDIT_FINANCIAL_ORG: string = this.BASE_PATH + "/edit-financial-org";
    static readonly PAGE_REGIST_BULK_FINANCIAL_ORG: string = this.BASE_PATH + "/regist-bulk-financial-org";

}
