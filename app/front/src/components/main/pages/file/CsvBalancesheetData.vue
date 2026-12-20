<script setup lang="ts">
import { LeastUserDto, type LeastUserDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { ref, type Ref } from 'vue';
import MockReadCsv from '../../../test/common/read_csv/MockReadCsv.vue';
import getTableYear from '../../utils/getTableYear.ts';


// よく使う定数
// const BLANK: string = "";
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

// 発生年
const tableYear: Ref<number> = ref(getTableYear());
const isMeisaisho: Ref<boolean> = ref(true); // チェックが要らないのは極めて例外的のはず

const userDto: Ref<LeastUserDtoInterface> = ref(new LeastUserDto());

function onCancel() {
    history.back();
}
function onSave() {
    // 政治団体と発生年を決定
    alert("csv解析処理");
}

</script>
<template>

    <!-- 仮ユーザ表示ー -->
    <MockAllUserInfo :user-dto="userDto"></MockAllUserInfo>

    <h1>csvファイルアップロード</h1>

    <MockReadCsv :user-dto="userDto"></MockReadCsv>

    <h3>アップロード後の処理</h3>

    <div class="one-line">
        <div class="left-area">
            発生年
        </div>
        <div class="right-area">
            {{ tableYear }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            処理パターン
        </div>
        <div class="right-area">
            <select>
                <option>全銀標準</option>
                <option>処理パターン1</option>
                <option>処理パターン2</option>
            </select>
            <span class="left-space"> フィルタ：<input type="text"></span>
            <button class="left-space">実行</button>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            振込明細
        </div>
        <div class="right-area">
            <input type="checkbox" v-model="isMeisaisho">支出は振込明細書に係る支出目的書に複写
        </div>
    </div>

    <!-- フッタ -->
    <div class="footer">
        <button class="footer-button" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
