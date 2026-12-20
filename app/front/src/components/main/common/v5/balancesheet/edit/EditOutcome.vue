<script setup lang="ts">
import { onMounted, ref, toRaw, type Ref } from 'vue';
import { SearchBalancesheetV05Dto, type SearchBalancesheetV05DtoInterface } from '../../../../dto/v05/balancesheet/searchBalancesheetV05Dto';
import { BalancesheetOutcomeV05BaseEntity, type BalancesheetOutcomeV05BaseEntityInterface } from '../../../../entity/balancesheetOutcomeV05BaseEntity';
import { getErrorUniqueIdMessage, MessageConstants, PagingControl, SearchKanrenshaKigyouDt, SearchKanrenshaPerson, SearchKanrenshaSeijidantai, type KanrenshaKigyouDtMasterEntityInterface, type KanrenshaPersonMasterEntityInterface, type KanrenshaSeijidantaiMasterEntityInterface } from 'seijishikin-jp-normalize_common-tool';
import { ShuushiDocV5YoushikiEdaIncomeConstants, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants, ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';
import EditViewV05AllOutcome from '../view_edit/EditViewV05AllOutcome.vue';
import YoushikiKbnOutcomeSelect from '../parts/YoushikiKbnOutcomeSelect.vue';
import KingakuView from '../../../kingaku/KingakuView.vue';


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
const MESS_PAGE_NAME: string = "政治資金収支報告書　支出編集";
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

// 様式番号検索条件 
const SEARCH_OK: boolean = true;
const isSearchKeijouKeihi: Ref<boolean> = ref(SEARCH_OK);
const isSearchSeijikatsudouhi: Ref<boolean> = ref(SEARCH_OK);
const isSearchKoufukinShishutsu: Ref<boolean> = ref(SEARCH_OK);

onMounted(() => {
    // 発生年しか編集させない
    searchLimitDateStart.value = tableYear + "-01-01";
    searchLimitDateEnd.value = tableYear + "-12-31";
    searchDto.value.tableYear = tableYear.value;
});

const searchDto: Ref<SearchBalancesheetV05DtoInterface> = ref(new SearchBalancesheetV05Dto());
const searchList: Ref<BalancesheetOutcomeV05BaseEntityInterface[]> = ref([]);

function onSearch() {
    const editEntity1: Ref<BalancesheetOutcomeV05BaseEntityInterface> = ref(new BalancesheetOutcomeV05BaseEntity());

    editEntity1.value.tableYear = tableYear.value;
    editEntity1.value.youshikiKbn = ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI;
    editEntity1.value.itemName = "通信";
    editEntity1.value.kingaku = 50000;
    editEntity1.value.kanrenshaCode = "123-456789";
    editEntity1.value.kanrenshaName = "迂回献金　太郎";
    editEntity1.value.kanrenshaKbn = ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.KOUNETSUSUI;
    editEntity1.value.kanrenshaAddress = "宮崎県実在市山麓町";
    editEntity1.value.kanrenshaShokugyou = "さすらい人";

    searchList.value.push(editEntity1.value);

    const editEntity2: Ref<BalancesheetOutcomeV05BaseEntityInterface> = ref(new BalancesheetOutcomeV05BaseEntity());
    searchList.value.push(editEntity2.value);
}


const isSearchKigyouDt: Ref<boolean> = ref(INIT_BOOLEAN);
const isSearchPerson: Ref<boolean> = ref(INIT_BOOLEAN)
const isSearchSeijidantai: Ref<boolean> = ref(INIT_BOOLEAN)

const selectedIndex: Ref<number> = ref(INIT_NUMBER);

function onKanrenshaSearch(index: number) {
    selectedIndex.value = index;
    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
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
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
}


function recieveKigyouDtInterface(entity: KanrenshaKigyouDtMasterEntityInterface) {

    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[selectedIndex.value];
    if (undefined !== tmpEntity) {
        tmpEntity.kanrenshaId = entity.kanrenshaKigyouDtMasterId;
        tmpEntity.kanrenshaCode = entity.kigyouDtKanrenshaCode;
        tmpEntity.kanrenshaName = entity.kanrenshaName;
        tmpEntity.kanrenshaAddress = entity.allAddress;
        tmpEntity.kanrenshaShokugyou = entity.kigyouDtDelegate;
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(selectedIndex.value);
    }

    isSearchKigyouDt.value = false;
}

function recievePersonInterface(entity: KanrenshaPersonMasterEntityInterface) {

    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[selectedIndex.value];
    if (undefined !== tmpEntity) {
        tmpEntity.kanrenshaId = entity.kanrenshaPersonMasterId;
        tmpEntity.kanrenshaCode = entity.personKanrenshaCode;
        tmpEntity.kanrenshaName = entity.kanrenshaName;
        tmpEntity.kanrenshaAddress = entity.allAddress;
        tmpEntity.kanrenshaShokugyou = entity.personShokugyou;

        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(selectedIndex.value);
    }
    isSearchPerson.value = false;
}

function recieveSeijidantaiInterface(entity: KanrenshaSeijidantaiMasterEntityInterface) {

    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[selectedIndex.value];
    if (undefined !== tmpEntity) {
        tmpEntity.kanrenshaId = entity.kanrenshaSeijidantaiMasterId;
        tmpEntity.kanrenshaCode = entity.seijidantaiKanrenshaCode;
        tmpEntity.kanrenshaName = entity.kanrenshaName;
        tmpEntity.kanrenshaAddress = entity.allAddress;
        tmpEntity.kanrenshaShokugyou = entity.seijidantaiDelegate;
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(selectedIndex.value);
    }


    isSearchSeijidantai.value = false;
}

function recieveCancelPerson() {
    isSearchPerson.value = false;
}
function recieveCancelKigyouDt() {
    isSearchKigyouDt.value = false;
}
function recieveCancelSeijidantai() {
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

function onDateChange(index: number) {
    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
}

function recieveKingaku(kingaku: number, index: number) {
    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
        tmpEntity.kingaku = kingaku;
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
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
const youshikiEntity: Ref<BalancesheetOutcomeV05BaseEntityInterface> = ref(new BalancesheetOutcomeV05BaseEntity());
function onEdit(editEntity: BalancesheetOutcomeV05BaseEntityInterface, index: number) {

    if (0 === editEntity.youshikiKbn) {
        // TODO 様式区分が設定されていないときは編集コンポーネントを表示しない
        alert("様式区分未指定");
        return;
    }

    youshikiEntity.value = editEntity;
    selectedIndex.value = index;
    isShow.value = true;
}

function recieveYoushikiKbnInterface(youshikiKbn: number, youshikiKbnEda: number, index: number) {

    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[index];
    if (undefined !== tmpEntity) {
        tmpEntity.youshikiKbn = youshikiKbn;
        if (disableKanrenshaSelect(tmpEntity)) {
            tmpEntity.youshikiEdaKbn = 0;
        }
        else {
            tmpEntity.youshikiEdaKbn = youshikiKbnEda;
        }

        // 指定した様式区分と継続事業が異なる場合は継続事業を初期化
        const shishtsuType: string = tmpEntity.keizokuJigyouType.split("-")[1];
        const typeData: string[] = shishtsuType.split("_");
        const oya: number = parseInt(typeData[0]);
        const eda: number = parseInt(typeData[1]);
        if (oya !== tmpEntity.youshikiKbn || eda !== tmpEntity.youshikiEdaKbn) {
            tmpEntity.keizokuJigyouCode = BLANK;
            tmpEntity.keizokuJigyouName = BLANK;
            tmpEntity.keizokuJigyouType = BLANK;
        }
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
}
const disableKanrenshaSelect = (tmpEntity: BalancesheetOutcomeV05BaseEntityInterface): boolean => {
    // 交付金の支出(16)では様式枝区分を使用しない
    return !(ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI === tmpEntity.youshikiKbn
        || ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === tmpEntity.youshikiKbn
    )
}

// TODO 仮の行表示は削除する
const showIndex: Ref<number> = ref(INIT_NUMBER)
function onShowEntity() {

    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[showIndex.value];
    if (undefined !== tmpEntity) {
        alert(JSON.stringify(tmpEntity));
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(showIndex.value);
    }
}

function recieveSave(savedEntity: BalancesheetOutcomeV05BaseEntityInterface, index: number) {
    const tmpEntity: undefined | BalancesheetOutcomeV05BaseEntityInterface = searchList.value[index];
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

function onCancel() {
    history.back();
}
function onSave() {
    alert("支出保存処理");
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

    <div class="one-line">
        <div class="left-area">
            様式番号
        </div>
        <div class="right-area">
            <input type="checkbox" v-model="isSearchKeijouKeihi">{{ ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI_TEXT }}
            <input type="checkbox" v-model="isSearchSeijikatsudouhi">{{
                ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI_TEXT }}
            <input type="checkbox" v-model="isSearchKoufukinShishutsu">{{
                ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU_TEXT }}
        </div>
    </div>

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

    <div class="one-line">
        <table>
            <tbody>
                <tr>
                    <th>日付</th>
                    <th>様式番号</th>
                    <th>小分類</th>
                    <th>継続事業</th>
                    <th>項目</th>
                    <th>金額</th>
                    <th>出金先</th>
                    <th>書証</th>
                    <th>編集</th>
                </tr>
                <tr v-for="(editEntity, index) in searchList">
                    <td><input type="date" v-model="editEntity.accrualDateValueString" @change="onDateChange(index)">
                    </td>
                    <td>
                        <YoushikiKbnOutcomeSelect :youshiki-kbn="editEntity.youshikiKbn"
                            :youshiki-kbn-eda="editEntity.youshikiEdaKbn" :index="index"
                            @send-youshiki-kbn-interface="recieveYoushikiKbnInterface">
                        </YoushikiKbnOutcomeSelect>
                    </td>
                    <td>{{ editEntity.himoku }}</td>
                    <td><span v-if="BLANK !== editEntity.keizokuJigyouCode"> ({{ editEntity.keizokuJigyouCode }})<br> {{
                        editEntity.keizokuJigyouName }}</span></td>
                    <td>{{ editEntity.itemName }}</td>
                    <td>
                        <KingakuView :kingaku="editEntity.kingaku" :index="index" @send-kingaku="recieveKingaku">
                        </KingakuView>
                    </td>
                    <td>
                        <div class="form-group-vertical name-input">
                            <div>
                                <!-- 収入と違って関連者は様式枝区分項目と連携しない -->
                                <select v-model="editEntity.kanrenshaKbn" class="short-input">
                                    <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.PERSON">{{
                                        ShuushiDocV5YoushikiEdaIncomeConstants.PERSON_TEXT }}</option>
                                    <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT">{{
                                        ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT_TEXT }}</option>
                                    <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI">{{
                                        ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI_TEXT }}</option>
                                </select><button class="left-space" @click="onKanrenshaSearch(index)">検索</button>

                            </div>
                            <div>
                                <input type="text" v-model="editEntity.kanrenshaCode" class="code-input"
                                    disabled="true">
                            </div>
                            <div>
                                <input type="text" v-model="editEntity.kanrenshaName" class="name-input"
                                    disabled="true">
                            </div>
                        </div>
                    </td>
                    <td><button>参照</button></td>
                    <td><button @click="onEdit(editEntity, index)">編集{{
                        convertRequiredString(editEntity.isEditRequire)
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

    <!-- 収支報告書収入編集 -->
    <div v-if="isShow" class="overBackground"></div>
    <div v-if="isShow" class="overComponent">
        <EditViewV05AllOutcome @send-cancel-shuushi-edit="recieveCancel" @send-save-shuushi-edit="recieveSave"
            :index="selectedIndex" :entity="youshikiEntity"></EditViewV05AllOutcome>
    </div>

</template>
<style scoped></style>
