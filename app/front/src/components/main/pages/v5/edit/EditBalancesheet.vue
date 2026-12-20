<script setup lang="ts">
import { computed, ref, type ComputedRef, type Ref } from 'vue';
import EditIncome from '../../../common/v5/balancesheet/edit/EditIncome.vue';
import EditOutcome from '../../../common/v5/balancesheet/edit/EditOutcome.vue';
import EditEstate from '../../../common/v5/balancesheet/edit/EditEstate.vue';
import EditRealEstate from '../../../common/v5/balancesheet/edit/EditRealEstate.vue';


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



const typeIncome: string = "1";
const typeOutcome: string = "2";
const typeEstate: string = "3";
const typeRealEstate: string = "4";

const worksType: Ref<String> = ref(typeIncome);

const viewIncome: ComputedRef<boolean> = computed(() => typeIncome === worksType.value);
const viewOutcome: ComputedRef<boolean> = computed(() => typeOutcome === worksType.value);
const viewEstate: ComputedRef<boolean> = computed(() => typeEstate === worksType.value);
const viewRealEstate: ComputedRef<boolean> = computed(() => typeRealEstate === worksType.value);


const disableRealEstate: ComputedRef<boolean> = computed(() => {
    {
        // TODO 資金管理団体かつすでに(2006年)段階で不動産の所有をし、報告のある団体
        // すでに資金管理団体の不動産の保有は禁じられているので後方互換
        return false;
    }
});

</script>
<template>
    <h1>編集処理</h1>

    <div class="one-line">
        <div class="left-area">
            表示項目
        </div>
        <div class="right-area">
            <input type="radio" v-model="worksType" :value="typeIncome">収入<input type="radio" v-model="worksType"
                :value="typeOutcome">支出<input type="radio" v-model="worksType" :value="typeEstate">資産<input type="radio"
                v-model="worksType" :value="typeRealEstate" :disabled="disableRealEstate">不動産利用の概況
        </div>
    </div>

    <!-- 収入項目コンポーネント -->
    <EditIncome v-if="viewIncome"></EditIncome>

    <!-- 支出項目項目コンポーネント -->
    <EditOutcome v-if="viewOutcome"></EditOutcome>

    <!-- 資産項目コンポーネント -->
    <EditEstate v-if="viewEstate"></EditEstate>

    <!-- 不動産利用の概況コンポーネント -->
    <EditRealEstate v-if="viewRealEstate"></EditRealEstate>

</template>
<style scoped></style>
