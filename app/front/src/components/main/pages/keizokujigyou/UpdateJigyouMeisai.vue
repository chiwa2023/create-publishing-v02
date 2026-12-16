<script setup lang="ts">
import { getErrorUniqueIdMessage, MessageConstants, MessageView, PagingControl, SearchKanrenshaKigyouDt, SearchKanrenshaPerson, SearchKanrenshaSeijidantai, type KanrenshaKigyouDtMasterEntityInterface, type KanrenshaPersonMasterEntityInterface, type KanrenshaSeijidantaiMasterEntityInterface, type SelectOptionStringDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { ref, toRaw, type Ref } from 'vue';
import getTableYear from '../../utils/getTableYear';
import { ShuushiDocV5YoushikiEdaIncomeConstants } from 'seijishikin-jp-normalize';
import RowKeizokujigyouMeisai from '../../common/keizokujigyou/RowKeizokujigyouMeisai.vue';
import { KeizokuJigyouMeisaiEntity, type KeizokuJigyouMeisaiEntityInterface } from '../../entity/keizokuJigyouMeisaiEntity.ts';
import getKingakuString from '../../utils/getKingakuString.ts';
import getBuissinessTypeList from './getBuissinessTypeList.ts';
import { PaymentCycleKbnConstants } from '../../common/establish/paymentCycleKbnConstants.ts';
import mockGetJigyouList from '../../../test/pages/keizokujigyou/mockGetJigyouList.ts';
import type { KeizokujigyouOptionDtoInterface } from '../../dto/keizokujigyou/keizokujigyouOptionDto.ts';


// よく使う定数
const BLANK: string = "";
const INIT_NUMBER: number = 0;
const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "継続事業明細修正";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
const pageNumber: Ref<number> = ref(INIT_NUMBER);
const allCount: Ref<number> = ref(INIT_NUMBER);
const limit: Ref<number> = ref(SEARCH_LIMIT);

// 発生年
const tableYear: Ref<number> = ref(getTableYear());

// TODO 編集する政治団体で会費事業を行うかどうかは、団体規約に記載があるのでそれを参照する
const paymentCycle: Ref<number> = ref(PaymentCycleKbnConstants.YEAR);
const hasKaihi: boolean = PaymentCycleKbnConstants.NO_SET !== paymentCycle.value;
const buissinessType: Ref<string> = ref(BLANK);
const jigyouTypeList: SelectOptionStringDtoInterface[] = getBuissinessTypeList(hasKaihi);

// 編集対象
const editEntity: Ref<KeizokuJigyouMeisaiEntityInterface> = ref(new KeizokuJigyouMeisaiEntity());

// 事業リスト
const bussinessList: Ref<KeizokujigyouOptionDtoInterface[]> = ref([]);
const selectedJigyou: Ref<string> = ref(BLANK);
function onFilterBuisiness() {
    bussinessList.value = mockGetJigyouList();
}

const listMeisai: Ref<KeizokuJigyouMeisaiEntityInterface[]> = ref([]);
// 明細検索
function onSearch() {

    // 選択された事業コードを基に該当データを検索
    const jigyouDto: SelectOptionStringDtoInterface | undefined
        = bussinessList.value.filter((e) => selectedJigyou.value == e.value)[0];

    if (undefined === jigyouDto) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(selectedJigyou.value);
        return;
    } else {
        // TODO 検索
        listMeisai.value.push(createEntity(1, jigyouDto));
        listMeisai.value.push(createEntity(2, jigyouDto));
    }
}

function createEntity(index: number, jigyouDto: SelectOptionStringDtoInterface): KeizokuJigyouMeisaiEntityInterface {

    const entity: KeizokuJigyouMeisaiEntityInterface = new KeizokuJigyouMeisaiEntity();
    entity.KeizokuJigyouMeisaiId = 100 + index;
    entity.KeizokuJigyouMeisaiCode = 50 + index;
    entity.accrualDateValueString = "2026-09-13";
    entity.jigyouId;
    entity.jigyouType = buissinessType.value;
    entity.jigyouCode = jigyouDto.value;
    entity.jigyouName = jigyouDto.text;

    return entity;
}


/* 関連者検索 */
const isSearchKigyouDt: Ref<boolean> = ref(INIT_BOOLEAN);
const isSearchPerson: Ref<boolean> = ref(INIT_BOOLEAN)
const isSearchSeijidantai: Ref<boolean> = ref(INIT_BOOLEAN)

function onKanrenshaSearch(index: number) {

    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];

    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    } else {
        switch (tmpEntity.kanrenshaKbn) {
            case ShuushiDocV5YoushikiEdaIncomeConstants.PERSON:
                isSearchPerson.value = true;
                break;
            case ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT:
                isSearchKigyouDt.value = true;
                break;
            case ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI:
                isSearchSeijidantai.value = true;
                break;
        }
    }
}


function recieveKigyouDtInterface(entity: KanrenshaKigyouDtMasterEntityInterface) {

    // 選択行を再度抽出
    const index = editIndex.value;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];
    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    }

    tmpEntity.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT;
    tmpEntity.kanrenshaCode = entity.kigyouDtKanrenshaCode;
    tmpEntity.kanrenshaId = entity.kanrenshaKigyouDtMasterId;
    tmpEntity.kanrenshaName = entity.kanrenshaName;

    isSearchKigyouDt.value = false;
}

function recievePersonInterface(entity: KanrenshaPersonMasterEntityInterface) {

    // 選択行を再度抽出
    const index = editIndex.value;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];
    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    }

    tmpEntity.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.PERSON;
    tmpEntity.kanrenshaCode = entity.personKanrenshaCode;
    tmpEntity.kanrenshaId = entity.kanrenshaPersonMasterId;
    tmpEntity.kanrenshaName = entity.kanrenshaName;

    isSearchPerson.value = false;
}

function recieveSeijidantaiInterface(entity: KanrenshaSeijidantaiMasterEntityInterface) {

    // 選択行を再度抽出
    const index = editIndex.value;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];
    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    }

    tmpEntity.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI;
    tmpEntity.kanrenshaCode = entity.seijidantaiKanrenshaCode;
    tmpEntity.kanrenshaId = entity.kanrenshaSeijidantaiMasterId;
    tmpEntity.kanrenshaName = entity.kanrenshaName;

    isSearchSeijidantai.value = false;
}

function recieveCancelPerson() {

    // TODO Mockデータ除去
    // 選択行を再度抽出
    const index = editIndex.value;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];
    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    }

    tmpEntity.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.PERSON;
    tmpEntity.kanrenshaCode = "person-01";
    tmpEntity.kanrenshaId = 114;
    tmpEntity.kanrenshaName = "個人　太郎";

    isSearchPerson.value = false;
}
function recieveCancelKigyouDt() {

    // TODO Mockデータ除去
    // 選択行を再度抽出
    const index = editIndex.value;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];
    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    }
    tmpEntity.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT;
    tmpEntity.kanrenshaCode = "kigyou-01";
    tmpEntity.kanrenshaId = 28;
    tmpEntity.kanrenshaName = "超元素製造組合";

    isSearchKigyouDt.value = false;
}
function recieveCancelSeijidantai() {

    // TODO Mockデータ除去
    // 選択行を再度抽出
    const index = editIndex.value;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];
    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    }

    tmpEntity.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI;
    tmpEntity.kanrenshaCode = "seijidantai-01";
    tmpEntity.kanrenshaId = 224;
    tmpEntity.kanrenshaName = "ちゃらんぽらん政治団体";

    isSearchSeijidantai.value = false;
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

function recievePagingNumber(selecteddNumber: number) {
    pageNumber.value = selecteddNumber;
    alert("ページ情報受信");
}

function onCancel() {
    history.back();
}
function onSave() {
    alert("保存");
}

const isEditMeisai: Ref<boolean> = ref(INIT_BOOLEAN);
const editIndex: Ref<number> = ref(INIT_NUMBER);
function onEdit(index: number) {

    editIndex.value = index;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined
        = listMeisai.value[index];

    if (undefined !== tmpEntity) {
        editEntity.value = structuredClone(toRaw(tmpEntity));
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    }

    isEditMeisai.value = true;
}

function recieveCancelKeijokujigyouMeisai() {
    isEditMeisai.value = false;
}
function recieveKeijokujigyouMeisaiInterface(entity: KeizokuJigyouMeisaiEntityInterface) {

    const index = editIndex.value;
    const tmpEntity: KeizokuJigyouMeisaiEntityInterface | undefined = listMeisai.value[index];

    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
        return;
    } else {
        // 編集の内容を該当行に複写
        tmpEntity.kingakuIncome = entity.kingakuIncome;
        tmpEntity.kingakuOutcome = entity.kingakuOutcome;
        tmpEntity.jigyouId = entity.jigyouId;
        tmpEntity.jigyouCode = entity.jigyouCode;
        tmpEntity.jigyouName = entity.jigyouName;
        tmpEntity.jigyouType = entity.jigyouType;
        tmpEntity.accrualDateValueString = entity.accrualDateValueString;
        tmpEntity.youshikiKbn = entity.youshikiKbn;
        tmpEntity.youshikiEdaKbn = entity.youshikiEdaKbn;
    }
    isEditMeisai.value = false;
}


function viewKingaku(kingaku: number): string {
    if (0 === kingaku) {
        return BLANK;
    } else {
        return getKingakuString(kingaku);
    }
}

</script>
<template>

    <h1>継続事業明細編集</h1><br>

    <h3>検索条件</h3>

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
            事業の種類
        </div>
        <div class="right-area">
            <select v-model="buissinessType">
                <option v-for="dto in jigyouTypeList" :value="dto.value"> {{ dto.text }}</option>
            </select>
            <button class="left-space" @click="onFilterBuisiness">絞り込み</button>
        </div>
    </div>


    <div class="one-line">
        <div class="left-area">
            継続事業
        </div>
        <div class="right-area">
            <select v-model="selectedJigyou">
                <option v-for="dto in bussinessList" :value="dto.value">{{ dto.text }}</option>
            </select>
            <button class="left-space" @click="onSearch">検索</button>

        </div>
    </div>

    <h3>検索結果</h3>

    <!-- ページング -->
    <PagingControl :all-count="allCount" :limit="limit" :page-number="pageNumber"
        @send-paging-number="recievePagingNumber"></PagingControl>

    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>日付</th>
                    <th>項目</th>
                    <th>入金</th>
                    <th>出金</th>
                    <th>対象者</th>
                    <th>書証</th>
                    <th>編集</th>
                </tr>
                <tr v-for="entity, index in listMeisai" :key="entity.KeizokuJigyouMeisaiId">
                    <td> {{ entity.accrualDateValueString }}</td>
                    <td> {{ entity.jigyouCode }} <br> {{ entity.jigyouName }}</td>
                    <td> {{ viewKingaku(entity.kingakuIncome) }}</td>
                    <td> {{ viewKingaku(entity.kingakuOutcome) }}</td>
                    <td>
                        <div class="form-group-vertical name-input">
                            <div>
                                <select v-model="entity.kanrenshaKbn" class="short-input">
                                    <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.PERSON">{{
                                        ShuushiDocV5YoushikiEdaIncomeConstants.PERSON_TEXT }}</option>
                                    <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT">{{
                                        ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT_TEXT }}</option>
                                    <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI">{{
                                        ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI_TEXT }}</option>
                                </select><button class="left-space" @click="onKanrenshaSearch(index)">検索</button>
                            </div>
                            <div>
                                <input type="text" v-model="entity.kanrenshaCode" class="code-input" disabled="true">
                            </div>
                            <div>
                                <input type="text" v-model="entity.kanrenshaName" class="name-input" disabled="true">
                            </div>
                        </div>
                    </td>
                    <td><button>履歴</button></td>
                    <td><button @click="onEdit(index)">編集</button></td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- ページング -->
    <PagingControl :all-count="allCount" :limit="limit" :page-number="pageNumber"
        @send-paging-number="recievePagingNumber"></PagingControl>

    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

    <!-- 個人検索 -->
    <div v-if="isSearchPerson" class="overBackground"></div>
    <div v-if="isSearchPerson" class="overComponent">
        <SearchKanrenshaPerson @send-person-interface="recievePersonInterface" @send-cancel-person="recieveCancelPerson"
            :is-raise-commponet="true">
        </SearchKanrenshaPerson>
    </div>

    <!-- 企業団体検索 -->
    <div v-if="isSearchKigyouDt" class="overBackground"></div>
    <div v-if="isSearchKigyouDt" class="overComponent">
        <SearchKanrenshaKigyouDt @send-kigyou-dt-interface="recieveKigyouDtInterface"
            @send-cancel-kigyou-dt="recieveCancelKigyouDt" :is-raise-commponet="true">
        </SearchKanrenshaKigyouDt>
    </div>

    <!-- 政治団体検索 -->
    <div v-if="isSearchSeijidantai" class="overBackground"></div>
    <div v-if="isSearchSeijidantai" class="overComponent">
        <SearchKanrenshaSeijidantai @send-seijidantai-interface="recieveSeijidantaiInterface"
            @send-cancel-seijidantai="recieveCancelSeijidantai" :is-raise-commponet="true">
        </SearchKanrenshaSeijidantai>
    </div>

    <!-- 継続事業明細行 -->
    <div v-if="isEditMeisai" class="overBackground"></div>
    <div v-if="isEditMeisai" class="overComponent">
        <RowKeizokujigyouMeisai :entity="editEntity" :index="editIndex"
            @send-cancel-keijokujigyou-meisai="recieveCancelKeijokujigyouMeisai"
            @send-keijokujigyou-meisai-interface="recieveKeijokujigyouMeisaiInterface">
        </RowKeizokujigyouMeisai>
    </div>

</template>
<style scoped></style>
