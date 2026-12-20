<script setup lang="ts">
import { ref, toRaw, type Ref } from 'vue';
import { SearchBalancesheetV05Dto, type SearchBalancesheetV05DtoInterface } from '../../../../dto/v05/balancesheet/searchBalancesheetV05Dto';
import { BalancesheetEstateV05BaseEntity, type BalancesheetEstateV05BaseEntityInterface } from '../../../../entity/balancesheetEstateV05BaseEntity';
import { ShuushiDocV5YoushikiEdaShisanConstants } from 'seijishikin-jp-normalize';
import { getErrorUniqueIdMessage, MessageConstants, MessageView } from 'seijishikin-jp-normalize_common-tool';
import KingakuView from '../../../kingaku/KingakuView.vue';
import EditViewV05AllEstate from '../view_edit/EditViewV05AllEstate.vue';


// よく使う定数
const BLANK: string = "";
const INIT_NUMBER: number = 0;
// const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "政治資金収支報告書資産編集";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
const pageNumber: Ref<number> = ref(INIT_NUMBER);
const allCount: Ref<number> = ref(INIT_NUMBER);
const limit: Ref<number> = ref(SEARCH_LIMIT);

// TODO ログインしているユーザから持ってくる
const tableYear: Ref<number> = ref(2027);

const searchLimitDateStart: Ref<string> = ref(BLANK);
const searchLimitDateEnd: Ref<string> = ref(BLANK);


const searchDto: Ref<SearchBalancesheetV05DtoInterface> = ref(new SearchBalancesheetV05Dto());
searchDto.value.tableYear = tableYear.value;

const searchList: Ref<BalancesheetEstateV05BaseEntityInterface[]> = ref([]);
function onSearch() {

    searchList.value.push();
    const editEntity1: Ref<BalancesheetEstateV05BaseEntityInterface> = ref(new BalancesheetEstateV05BaseEntity());
    editEntity1.value.tableYear = tableYear.value;
    editEntity1.value.accrualDateValueString = "2026-09-24";
    // editEntity1.value.tekiyou = "項目名称";
    editEntity1.value.kingaku = 5989;
    editEntity1.value.youshikiEdaKbn = ShuushiDocV5YoushikiEdaShisanConstants.DOUSAN;

    searchList.value.push(editEntity1.value);

    const editEntity2: Ref<BalancesheetEstateV05BaseEntityInterface> = ref(new BalancesheetEstateV05BaseEntity());
    editEntity2.value.tableYear = tableYear.value;

    searchList.value.push(editEntity2.value);
}

function recieveKingaku(kingaku: number, index: number) {
    const tmpEntity: undefined | BalancesheetEstateV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
        tmpEntity.kingaku = kingaku;
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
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

function onDateChange(index: number) {

    const tmpEntity: undefined | BalancesheetEstateV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
}

// TODO 仮の行表示は削除する
const showIndex: Ref<number> = ref(INIT_NUMBER)
function onShowEntity() {

    const tmpEntity: undefined | BalancesheetEstateV05BaseEntityInterface = searchList.value[showIndex.value];
    if (undefined !== tmpEntity) {
        alert(JSON.stringify(tmpEntity));
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(showIndex.value);
    }
}

function convertRequiredString(isRewuire: boolean): string {
    if (isRewuire) {
        return "＊";
    } else {
        return BLANK;
    }
}

const isShow: Ref<boolean> = ref(false);
const youshikiEntity: Ref<BalancesheetEstateV05BaseEntityInterface> = ref(new BalancesheetEstateV05BaseEntity());
const selectedIndex: Ref<number> = ref(INIT_NUMBER);
function onEdit(editEntity: BalancesheetEstateV05BaseEntityInterface, index: number) {
    if (BLANK === editEntity.youshikiEdaKbn) {
        // TODO 様式区分が設定されていないときは編集コンポーネントを表示しない
        alert("様式区分未指定");
        return;
    }

    youshikiEntity.value = editEntity;
    selectedIndex.value = index;
    isShow.value = true;
}

function recieveSave(savedEntity: BalancesheetEstateV05BaseEntityInterface, index: number) {
    const tmpEntity: undefined | BalancesheetEstateV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
        searchList.value[index] = structuredClone(toRaw(savedEntity));
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
    isShow.value = false;
}
function recieveCancel() {
    isShow.value = false;
}
function onEdakbnChange(index: number) {
    const tmpEntity: undefined | BalancesheetEstateV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
}


function onCancel() {
    history.back();
}
function onSave() {
    alert("資産編集処理");
}

</script>
<template>
    <h1>{{ MESS_PAGE_NAME }}</h1><br>

    <h3>検索条件</h3><br>
    <div class="one-line">
        <div class="left-area">
            発生年
        </div>
        <div class="right-area">
            {{ searchDto.tableYear }}
        </div>
    </div>
    <div class="one-line">
        <div class="left-area">
            日付
        </div>
        <div class="right-area">
            <input type="date" v-model="searchDto.startDate" :min="searchLimitDateStart" :max="searchLimitDateEnd">
            <span class="left-space">から</span> <input v-model="searchDto.endDate" type="date"
                :min="searchLimitDateStart" :max="searchLimitDateEnd" class="left-space"> <span
                class="left-space">まで</span>
        </div>
    </div>

    <!-- 
    <div class="one-line">
        <div class="left-area">
            様式番号
        </div>
        <div class="right-area">
            <div>
                <input type="checkbox" v-model="isSearchKikanshi">{{ ShuushiDocV5YoushikiKbnConstants.KIKANSHI_TEXT }}
                <input type="checkbox" v-model="isSearchShakunyukin" class="left-space">{{
                    ShuushiDocV5YoushikiKbnConstants.SHAKUNYUKIN_TEXT }}
                <input type="checkbox" v-model="isSearchKoufukin" class="left-space">{{
                    ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_TEXT }}
                <input type="checkbox" v-model="isSearchOther" class="left-space">{{
                    ShuushiDocV5YoushikiKbnConstants.SHUUNYU_SONOTA_TEXT
                }}
            </div>
            <div>
                <input type="checkbox" v-model="isSearchDonate">{{ ShuushiDocV5YoushikiKbnConstants.DONATE_TEXT }}
                <input type="checkbox" v-model="isSearchDonateAssen" class="left-space">{{
                    ShuushiDocV5YoushikiKbnConstants.DONATE_ASSEN_TEXT }}
                <input type="checkbox" v-model="isSearchDonateTokumei" class="left-space">{{
                    ShuushiDocV5YoushikiKbnConstants.DONATE_TOKUMEI_TEXT }}
                <input type="checkbox" v-model="isSearchTokuteiParty" class="left-space">{{
                    ShuushiDocV5YoushikiKbnConstants.TOKUTEI_PARTY_TEXT }}
                <input type="checkbox" v-model="isSearchParty" class="left-space">{{
                    ShuushiDocV5YoushikiKbnConstants.PARTY_TEXT }}
                <input type="checkbox" v-model="isSearchPartyAssen">{{
                    ShuushiDocV5YoushikiKbnConstants.PARTY_ASSEN_TEXT }}
            </div>
        </div>
    </div>
    -->

    <div class="one-line">
        <div class="left-area">
            無償提供
        </div>
        <div class="right-area">
            <input type="checkbox">無償提供を含む
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            検索
        </div>
        <div class="right-area">
            <button @click="onSearch">検索</button>
        </div>
    </div>

    <h3>検索結果</h3><br>
    <!-- ページング -->
    <PagingControl :all-count="allCount" :limit="limit" :page-number="pageNumber"
        @send-paging-number="recievePagingNumber"></PagingControl>


    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>日付</th>
                    <th>様式番号枝番</th>
                    <th>摘要</th>
                    <th>金額</th>
                    <th>書証</th>
                    <th>編集</th>
                </tr>
                <tr v-for="(editEntity, index) in searchList">
                    <td><input type="date" v-model="editEntity.accrualDateValueString" @change="onDateChange(index)">
                    </td>

                    <td>
                        <select v-model="editEntity.youshikiEdaKbn" @change="onEdakbnChange(index)">
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.TOCHI">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.TOCHI_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.TATEMONO">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.TATEMONO_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.CHIJOUKEN">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.CHIJOUKEN_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.DOUSAN">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.DOUSAN_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.YOKIN">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.YOKIN_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.SHINTAKU">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.SHINTAKU_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.YUUKA_SHOKEN">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.YUUKA_SHOKEN_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.SHUSSHI">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.SHUSSHI_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.KASHITSUKE">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.KASHITSUKE_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.SHIKIKIN">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.SHIKIKIN_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.SHISETSU_RIYOU">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.SHISETSU_RIYOU_TEXT }}</option>
                            <option :value="ShuushiDocV5YoushikiEdaShisanConstants.SHAKUNYUUKIN">{{
                                ShuushiDocV5YoushikiEdaShisanConstants.SHAKUNYUUKIN_TEXT }}</option>
                        </select>
                    </td>

                    <td><input type="text" v-model="editEntity.tekiyou" disabled="true"> </td>

                    <td>
                        <KingakuView :kingaku="editEntity.kingaku" :index="index" @send-kingaku="recieveKingaku">
                        </KingakuView>
                    </td>

                    <td><button>参照</button></td>
                    <td><button @click="onEdit(editEntity, index)">編集{{ convertRequiredString(editEntity.isEditRequire)
                    }}</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- ページング -->
    <PagingControl :all-count="allCount" :limit="limit" :page-number="pageNumber"
        @send-paging-number="recievePagingNumber"></PagingControl>

    <!-- フッタ -->
    <div class="footer">
        <button class="footer-button" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

    <div class="one-line">
        <input type="number" v-model="showIndex"><button @click="onShowEntity" class="left-space">押す</button>
    </div>

    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

    <!-- 収支報告書収入編集 -->
    <div v-if="isShow" class="overBackground"></div>
    <div v-if="isShow" class="overComponent">
        <EditViewV05AllEstate @send-cancel-estate-edit="recieveCancel" @send-save-estate-edit="recieveSave"
            :index="selectedIndex" :entity="youshikiEntity">
        </EditViewV05AllEstate>
    </div>


</template>
<style scoped></style>
