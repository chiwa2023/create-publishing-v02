<script setup lang="ts">
import { ref, type Ref } from 'vue';
import MockAllUserInfo from '../../../test/common/user_info/MockAllUserInfo.vue';
import { LeastUserDto, type LeastUserDtoInterface, type SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import router from '../../../../router';
import RoutePathConstants from '../../../../routePathConstants';
import getTableYearList from '../../utils/getTableYearList.ts';

// よく使う定数
const BLANK: string = "";
// const INIT_NUMBER: number = 0;
// const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
// const MESS_PAGE_NAME: string = "フロア郵便番号追加";
// const INIT_CALLER: string = "no branch";
// const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
// const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
// const caller: Ref<string> = ref(INIT_CALLER);
// const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

const userDto: Ref<LeastUserDtoInterface> = ref(new LeastUserDto());

function onCancel() {
    router.push(RoutePathConstants.PAGE_LOGOUT);
}
const tableYearList: Ref<SelectOptionNumberDtoInterface[]> = ref(getTableYearList());
const now: Date = new Date();
const tableYear: Ref<number> = ref(now.getFullYear());

const nextPage: Ref<string> = ref(BLANK);

function onSave() {
    sessionStorage.setItem("tableYear", String(tableYear.value));
}

function onTransfer() {
    // 政治団体と発生年を決定
    sessionStorage.setItem("tableYear", String(tableYear.value));
    router.push(nextPage.value);
}

</script>
<template>

    <!-- 仮ユーザ表示ー -->
    <MockAllUserInfo :user-dto="userDto"></MockAllUserInfo>

    <h1>編集団体・年度指定</h1><br>

    <h3 class="accent-h3">編集対象設定</h3>
    <div class="one-line">
        <div class="left-area">
            団体名
        </div>
        <div class="right-area">
            <select>
                <option>団体1</option>
                <option>団体2</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            発生年
        </div>
        <div class="right-area">
            <select v-model="tableYear">
                <option v-for="dto in tableYearList" :value="dto.value">{{ dto.text }}</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            これからする作業
        </div>
        <div class="right-area">
            <input type="radio" v-model="nextPage" :value="RoutePathConstants.PAGE_UPLOAD_CSV">csv書証アップロード
            <input type="radio" v-model="nextPage" :value="RoutePathConstants.PAGE_UPLOAD_OTHER"
                class="left-space">その他書証アップロード
            <input type="radio" v-model="nextPage" :value="RoutePathConstants.PAGE_JOURNAL_V05"
                class="left-space">アップロード済データ仕訳
            <input type="radio" v-model="nextPage" :value="RoutePathConstants.PAGE_EDIT_BALANCESHEET_V05"
                class="left-space">仕訳済修正
        </div>
    </div>

    <div class="footer">
        <button class="footer-button" @click="onCancel">ログアウト</button>
        <button class="footer-button left-space" @click="onSave">年保存</button>
        <button class="footer-button left-space" @click="onTransfer">送信</button>
    </div>

    <hr>
    <h3>サイドメニューに載せる</h3><br>

    <div class="one-line">
        <div class="menu-container">
            <div class="menu-section">
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_EDIT_KANRENSHA_ATTRIBUTE>関連者追加属性</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_EDIT_SEIJIDANTAI_PUBLISHING_SETTING>
                    収支報告書表示下限団体設定</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_EDIT_KEIZOKU_MASTER>継続事業マスタ</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_EDIT_KEIZOKU_MEISAII>継続事業マスタ詳細</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_UPDATE_KEIZOKU_MEISAI>継続事業明細修正</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_PAYMENT_SUPPORT>支出処理補助</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_ESTABLISH_SEIJIDANTAI>政治団体登録</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_EDIT_SEIJIDANTAI>政治団体編集</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_EDIT_SEIJIDANTAI_ATTRIBUTE>政治団体追加属性
                </RouterLink>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="menu-container">
            <div class="menu-section">
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_EDIT_FINANCIAL_ORG>金融機関編集</RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_REGIST_BULK_FINANCIAL_ORG>金融機関CSV一括修正
                </RouterLink>
                <RouterLink class="menu-item" :to=RoutePathConstants.PAGE_UPDATE_PUBLISH_KAGEN>収支報告書下限編集</RouterLink>
            </div>
        </div>
    </div>

</template>
<style scoped></style>
