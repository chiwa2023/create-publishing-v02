import { createRouter, createWebHistory } from "vue-router";
import RoutePathConstants from "./routePathConstants";

const routes = [
    // トップ
    { path: RoutePathConstants.PAGE_LOGIN, name: "TopPage", component: () => import("./components/main/pages/TopPage.vue") },
    // ログアウト
    { path: RoutePathConstants.PAGE_LOGOUT, name: "Logout", component: () => import("./components/main/pages/Logout.vue") },

    // 開発台紙
    { path: RoutePathConstants.PAGE_COMPONENT, name: "BaseComponent", component: () => import("./components/main/BaseComponent.vue") },

    // 仮メニュー
    { path: RoutePathConstants.PAGE_MENU_TEMP, name: "MenuTempBase", component: () => import("./components/main/pages/menu/MenuTempBase.vue") },

    /* Version5 */
    // 編集
    { path: RoutePathConstants.PAGE_EDIT_BALANCESHEET_V05, name: "EditBalancesheet", component: () => import("./components/main/pages/v5/edit/EditBalancesheet.vue") },
    // CSVアップロード
    { path: RoutePathConstants.PAGE_UPLOAD_CSV, name: "CsvBalancesheetData", component: () => import("./components/main/pages/file/CsvBalancesheetData.vue") },
    // 書証アップロード
    { path: RoutePathConstants.PAGE_UPLOAD_OTHER, name: "ShoshouFile", component: () => import("./components/main/pages/file/ShoshouFile.vue") },

    /** 政治資金収支報告書V05View */
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_01, name: "ViewV05Youshiki01", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki01.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_02, name: "ViewV05Youshiki02", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki02.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_03, name: "ViewV05Youshiki03", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki03.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_04, name: "ViewV05Youshiki04", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki04.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_05, name: "ViewV05Youshiki05", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki05.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_06, name: "ViewV05Youshiki06", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki06.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_0701, name: "ViewV05Youshiki0701", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki0701.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_0702, name: "ViewV05Youshiki0702", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki0702.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_0703, name: "ViewV05Youshiki0703", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki0703.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_0801, name: "ViewV05Youshiki0801", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki0801.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_0802, name: "ViewV05Youshiki0802", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki0802.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_0803, name: "ViewV05Youshiki0803", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki0803.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_09, name: "ViewV05Youshiki09", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki09.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_10, name: "ViewV05Youshiki10", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki10.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1101, name: "ViewV05Youshiki1101", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1101.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1102, name: "ViewV05Youshiki1102", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1102.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1103, name: "ViewV05Youshiki1103", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1103.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1201, name: "ViewV05Youshiki1201", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1201.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1202, name: "ViewV05Youshiki1202", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1202.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1203, name: "ViewV05Youshiki1203", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1203.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_13, name: "ViewV05Youshiki13", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki13.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1401, name: "ViewV05Youshiki1401", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1401.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1402, name: "ViewV05Youshiki1402", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1402.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1403, name: "ViewV05Youshiki1403", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1403.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1501, name: "ViewV05Youshiki1501", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1501.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1502, name: "ViewV05Youshiki1502", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1502.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1503, name: "ViewV05Youshiki1503", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1503.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1504, name: "ViewV05Youshiki1504", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1504.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1505, name: "ViewV05Youshiki1505", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1505.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1506, name: "ViewV05Youshiki1506", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1506.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1507, name: "ViewV05Youshiki1507", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1507.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1508, name: "ViewV05Youshiki1508", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1508.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1509, name: "ViewV05Youshiki1509", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1509.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_16, name: "ViewV05Youshiki16", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki16.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_17, name: "ViewV05Youshiki17", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki17.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1801, name: "ViewV05Youshiki1801", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1801.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1802, name: "ViewV05Youshiki1802", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1802.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1803, name: "ViewV05Youshiki1803", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1803.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1804, name: "ViewV05Youshiki1804", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1804.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1805, name: "ViewV05Youshiki1805", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1805.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1806, name: "ViewV05Youshiki1806", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1806.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1807, name: "ViewV05Youshiki1807", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1807.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1808, name: "ViewV05Youshiki1808", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1808.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1809, name: "ViewV05Youshiki1809", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1809.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1810, name: "ViewV05Youshiki1810", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1810.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1811, name: "ViewV05Youshiki1811", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1811.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_1812, name: "ViewV05Youshiki1812", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki1812.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_19, name: "ViewV05Youshiki19", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki19.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_20, name: "ViewV05Youshiki20", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki20.vue") },

    /** 政党交付金使途報告書V05View */
    { path: RoutePathConstants.PAGE_SHITO_V05_1401, name: "ViewV05Shito04141", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04141.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1402, name: "ViewV05Shito04142", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04142.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1403, name: "ViewV05Shito04143", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04143.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1501, name: "ViewV05Shito04151", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04151.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1502, name: "ViewV05Shito04152", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04152.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1503, name: "ViewV05Shito04153", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04153.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1504, name: "ViewV05Shito04154", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04154.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1505, name: "ViewV05Shito04155", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04155.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1506, name: "ViewV05Shito04156", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04156.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1507, name: "ViewV05Shito04157", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04157.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1508, name: "ViewV05Shito04158", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04158.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1509, name: "ViewV05Shito04159", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04159.vue") },
    { path: RoutePathConstants.PAGE_SHITO_V05_1600, name: "ViewV05Shito04160", component: () => import("./components/main/common/v5/shito/view/ViewV05Shito04160.vue") },

    /** 政治団体設立 */
    { path: RoutePathConstants.PAGE_ESTABLISH_SEIJIDANTAI, name: "EstablishSeijidantai", component: () => import("./components/main/pages/establish/EstablishSeijidantai.vue") },
    { path: RoutePathConstants.PAGE_EDIT_SEIJIDANTAI, name: "EditSeijidantaiProperty", component: () => import("./components/main/pages/edit_org/EditSeijidantaiProperty.vue") },
    { path: RoutePathConstants.PAGE_SEIJIDANTAI_SETSURITSUTODOKE, name: "SeijidantaiSetsuritsuTdoke", component: () => import("./components/main/common/establish/SeijidantaiSetsuritsuTdoke.vue") },
    { path: RoutePathConstants.PAGE_SEIJIDANTAI_DANTAI_KIYAKU, name: "DantaiKiyaku", component: () => import("./components/main/common/establish/DantaiKiyaku.vue") },
    { path: RoutePathConstants.PAGE_SEIJIDANTAI_IDOUTODOKE, name: "Idoutodoke", component: () => import("./components/main/common/establish/Idoutodoke.vue") },

    /** 関連者追加属性 */
    { path: RoutePathConstants.PAGE_EDIT_KANRENSHA_ATTRIBUTE, name: "EditKanrenshaAttribute", component: () => import("./components/main/pages/kanrensha_attribute/EditKanrenshaAttribute.vue") },
    /** 自団体追加属性 */
    { path: RoutePathConstants.PAGE_EDIT_SEIJIDANTAI_ATTRIBUTE, name: "EditSeijidantaiAttribute", component: () => import("./components/main/pages/seijidanatai_attribute/EditSeijidantaiAttribute.vue") },
    /** 年下限団体固有設定 */
    { path: RoutePathConstants.PAGE_EDIT_SEIJIDANTAI_PUBLISHING_SETTING, name: "EditPublishingSetteingSeijidantai", component: () => import("./components/main/pages/seijidanatai_attribute/EditPublishingSetteingSeijidantai.vue") },

    /** 収支報告書年下限 */
    { path: RoutePathConstants.PAGE_UPDATE_PUBLISH_KAGEN, name: "UpdatePublishingSetteing", component: () => import("./components/main/pages/v5/setting/UpdatePublishingSetteing.vue") },


    /** 継続事業 */
    { path: RoutePathConstants.PAGE_UPDATE_KEIZOKU_MEISAI, name: "UpdateJigyouMeisai", component: () => import("./components/main/pages/keizokujigyou/UpdateJigyouMeisai.vue") },
    { path: RoutePathConstants.PAGE_EDIT_KEIZOKU_MASTER, name: "EditJIgyouMaster", component: () => import("./components/main/pages/keizokujigyou/EditJIgyouMaster.vue") },
    { path: RoutePathConstants.PAGE_EDIT_KEIZOKU_MEISAII, name: "EditKeizokujigyou", component: () => import("./components/main/pages/keizokujigyou/EditKeizokujigyou.vue") },

    /** 支出処理補助 */
    { path: RoutePathConstants.PAGE_PAYMENT_SUPPORT, name: "PaymentSupport", component: () => import("./components/main/pages/payment_support/PaymentSupport.vue") },

    /** 金融機関マスタ */
    { path: RoutePathConstants.PAGE_EDIT_FINANCIAL_ORG, name: "EditFinancialOrg", component: () => import("./components/main/pages/financial_institution/EditFinancialOrg.vue") },
    { path: RoutePathConstants.PAGE_REGIST_BULK_FINANCIAL_ORG, name: "RegistBulkFinancialOrg", component: () => import("./components/main/pages/financial_institution/RegistBulkFinancialOrg.vue") },

];

const router = createRouter({
    history: createWebHistory(), // HTML5 History モード
    routes,
});

export default router;