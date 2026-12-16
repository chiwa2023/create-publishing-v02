<script setup lang="ts">
import { ref, type Ref } from 'vue';
import type { SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import getTableYearList from '../../utils/getTableYearList';
import mockGetJigyouList from '../../../test/pages/keizokujigyou/mockGetJigyouList.ts';
import type { KeizokujigyouOptionDtoInterface } from '../../dto/keizokujigyou/keizokujigyouOptionDto.ts';
import { KeizokuJigyouDetailEntity, type KeizokuJigyouDetailEntityInterface } from '../../entity/keizokuJigyouDetailEntity.ts';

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

// 
const tableYearList: Ref<SelectOptionNumberDtoInterface[]> = ref(getTableYearList());
const now: Date = new Date();
const tableYear: Ref<number> = ref(now.getFullYear());
const minDate: string = tableYear.value + "-01-01";
const maxDate: string = tableYear.value + "-12-31";

// 事業リスト
const bussinessList: Ref<KeizokujigyouOptionDtoInterface[]> = ref(mockGetJigyouList());
const editJigyou: Ref<string> = ref(BLANK);

// 編集Entity
const editEntity: Ref<KeizokuJigyouDetailEntityInterface> = ref(new KeizokuJigyouDetailEntity());

function onCancel() {
    history.back();
}
function onSave() {
    alert("保存");
}
</script>
<template>

    <h1>継続事業設定明細</h1>

    <div class="one-line">
        <div class="left-area">
            事業の種類
        </div>
        <div class="right-area">
            <select v-model="editJigyou">
                <option v-for="dto in bussinessList" :value="dto.value"> {{ dto.text }}</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            発生年
        </div>
        <div class="right-area">
            <select v-model="editEntity.tableYear">
                <option v-for="dto in tableYearList" :value="dto.value">{{ dto.text }}</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            実施日
        </div>
        <div class="right-area">
            <input type="date" v-model="editEntity.accrualDateValueString" :min="minDate" :max="maxDate">
        </div>
    </div>

    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
