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
    { path: RoutePathConstants.PAGE_UPLOAD_CSV, name: "FileUpload", component: () => import("./components/main/pages/file/FileUpload.vue") },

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
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_14, name: "ViewV05Youshiki14", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki14.vue") },
    { path: RoutePathConstants.PAGE_SHUUSHI_V05_15, name: "ViewV05Youshiki15", component: () => import("./components/main/common/v5/balancesheet/view/ViewV05Youshiki15.vue") },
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

    // /** 政治資金収支報告書V05編集View */
    // { path: RoutePathConstants.PAGE_SHUUSHI_V05_03_EDIT, name: "EditViewV05Youshiki03", component: () => import("./components/main/common/v5/balancesheet/view_edit/EditViewV05Youshiki03.vue") },

];

const router = createRouter({
    history: createWebHistory(), // HTML5 History モード
    routes,
});

export default router;