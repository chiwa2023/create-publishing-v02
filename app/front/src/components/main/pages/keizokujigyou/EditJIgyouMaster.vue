<script setup lang="ts">
import { ref, toRaw, type Ref } from 'vue';
import type { SelectOptionStringDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { PaymentCycleKbnConstants } from '../../common/establish/paymentCycleKbnConstants';
import getBuissinessTypeList from './getBuissinessTypeList';
import { FinancialInfoDto, type FinancialInfoDtoInterface } from '../../dto/financial_institution/financialInfoDto';
import ViewFinancialOrg from '../../common/financial_institution/ViewFinancialOrg.vue';
import { KeizokuJigyouMasterEntity, type KeizokuJigyouMasterEntityInterface } from '../../entity/keizokuJigyouMasterEntity.ts';
import mockGetJigyouList from '../../../test/pages/keizokujigyou/mockGetJigyouList.ts';
import { ZenginFormatConstantsDeposit } from '../../dto/financial_institution/zenginFormatConstantsDeposit.ts';
import type { KeizokujigyouOptionDtoInterface } from '../../dto/keizokujigyou/keizokujigyouOptionDto.ts';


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

// 編集Entity
const editEntity: Ref<KeizokuJigyouMasterEntityInterface> = ref(new KeizokuJigyouMasterEntity());

// 事業リスト
const bussinessList: Ref<KeizokujigyouOptionDtoInterface[]> = ref(mockGetJigyouList());
const editJigyou: Ref<string> = ref(BLANK);

// TODO 編集する政治団体で会費事業を行うかどうかは、団体規約に記載があるのでそれを参照する
const paymentCycle: Ref<number> = ref(PaymentCycleKbnConstants.YEAR);
const hasKaihi: boolean = PaymentCycleKbnConstants.NO_SET !== paymentCycle.value;
const jigyouTypeList: SelectOptionStringDtoInterface[] = getBuissinessTypeList(hasKaihi);

const financialInfoDto: Ref<FinancialInfoDtoInterface> = ref(new FinancialInfoDto());

function onCancel() {
    history.back();
}
function onSave() {
    editEntity.value.orgCode = financialInfoDto.value.orgCode;
    editEntity.value.orgName = financialInfoDto.value.orgName;
    editEntity.value.branchCode = financialInfoDto.value.branchCode;
    editEntity.value.branchName = financialInfoDto.value.branchName;
    editEntity.value.depositType = financialInfoDto.value.depositType;
    editEntity.value.kouzaNameKana = financialInfoDto.value.kouzaNameKana;
    editEntity.value.kouzaNameKanji = financialInfoDto.value.kouzaNameKanji;
    editEntity.value.kouzaNo = financialInfoDto.value.kouzaNo;
    editEntity.value.kouzaNoEda = financialInfoDto.value.kouzaNoEda;

    alert("保存" + JSON.stringify(editEntity.value));
}

function recieveFinancialInfoInterface(dto: FinancialInfoDtoInterface) {
    financialInfoDto.value = structuredClone(toRaw(dto));
}

function onAdd() {
    editEntity.value = new KeizokuJigyouMasterEntity();
}

function onEditJigyouChange() {

    editEntity.value.keizokuJigyouCode = editJigyou.value;

    // TODO 事業コードからマスタ呼び出し
    editEntity.value.keizokuJigyouName = bussinessList.value.filter((e) => e.value === editJigyou.value)[0].text;
    editEntity.value.keizokuJigyouType = "3-15_3";
    financialInfoDto.value.depositType = ZenginFormatConstantsDeposit.CURRENT;
}
</script>
<template>
    <h1>継続事業設定</h1>

    <h3>継続事業指定</h3>

    <div class="one-line">
        <div class="left-area">
            事業の種類
        </div>
        <div class="right-area">
            <select v-model="editJigyou" @change="onEditJigyouChange">
                <option v-for="dto in bussinessList" :value="dto.value"> {{ dto.text }}</option>
            </select>
            <button class="left-space" @click="onAdd">新規追加</button>
        </div>
    </div>


    <h3>継続事業編集</h3>

    <div class="one-line">
        <div class="left-area">
            事業コード
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.keizokuJigyouCode" class="code-input" disabled="true">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            事業の名称
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.keizokuJigyouName" class="name-input">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            事業の種類
        </div>
        <div class="right-area">
            <select v-model="editEntity.keizokuJigyouType">
                <option v-for="dto in jigyouTypeList" :value="dto.value"> {{ dto.text }}</option>
            </select>
        </div>
    </div>

    <h3>専用金融機関口座</h3>
    <ViewFinancialOrg :is-disable-edit="true" :dto="financialInfoDto" :is-over-view="false"
        @send-financial-info-interface="recieveFinancialInfoInterface"></ViewFinancialOrg>

    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>
</template>
<style scoped></style>
