<script setup lang="ts">
import { computed, onMounted, ref, toRaw, type ComputedRef, type Ref } from 'vue';
import getTableYearList from '../../utils/getTableYearList';
import { getErrorUniqueIdMessage, MessageConstants, MessageView, type SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import getTableYear from '../../utils/getTableYear';
import KingakuView from '../../common/kingaku/KingakuView.vue';
import { SeijidantaiPublishingSettingBaseEntity, type SeijidantaiPublishingSettingBaseEntityInterface } from '../../entity/seijidantaiPublishingSettingBaseEntity.ts';
import { ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';
import getKingakuString from '../../utils/getKingakuString.ts';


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
const MESS_PAGE_NAME: string = "フロア郵便番号追加";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

// 表示方法
const lineHide: number = 0;
const lineMasking: number = 1;
const lineAll: number = 2;

function getTypeLabel(viewType: number): string {

    switch (viewType) {
        case lineHide:
            return "表示しない";
        case lineMasking:
            return "マスク表示";
        case lineAll:
            return "全表示";
        default:
            return BLANK;
    }
}

// 選択設定
const isRawSetting: ComputedRef<boolean> = computed(() => {

    if (editEntity.value.underLimit < editEntity.value.limitMyself) {
        return true; // 法律より大きい金額で隠すことを許可しない
    }
    return false;
});

function getSettingLabel(isMyself: boolean): string {

    if (isMyself) {
        return "団体独自設定";
    } else {
        return "法律設定";
    }
}

// 年選択
const tableYearList: Ref<SelectOptionNumberDtoInterface[]> = ref(getTableYearList());
const selectedYear: Ref<number> = ref(getTableYear()); // 最初に設定した編集年

// 編集リスト(実質変更できるのは下限金額のみ)
const listLimit: Ref<SeijidantaiPublishingSettingBaseEntityInterface[]> = ref([]);
const editEntity: Ref<SeijidantaiPublishingSettingBaseEntityInterface> = ref(new SeijidantaiPublishingSettingBaseEntity());

onMounted(() => {
    getSetting();
});

function getSetting() {
    // TODO 必要な様式番号の分だけ法律上の設定を呼び出し
    listLimit.value.splice(0);

    // 収入
    listLimit.value.push(createEntityy(6));
    listLimit.value.push(createEntityy(7));
    listLimit.value.push(createEntityy(8));
    listLimit.value.push(createEntityy(9));
    listLimit.value.push(createEntityy(11));
    listLimit.value.push(createEntityy(12));

    // 支出(支出は国会議員政治団体区分で呼び出しが異なる)
    listLimit.value.push(createEntityy(14));
    listLimit.value.push(createEntityy(15));

}

function createEntityy(youshikiKbn: number): SeijidantaiPublishingSettingBaseEntityInterface {
    const entity: SeijidantaiPublishingSettingBaseEntityInterface = new SeijidantaiPublishingSettingBaseEntity();
    entity.tableYear = selectedYear.value;
    entity.youshikiKbn = youshikiKbn;
    entity.underLimit = youshikiKbn + 2000;
    entity.limitMyself = youshikiKbn + 4000;
    entity.viewType = lineMasking;
    return entity;
}

let editIndex: number = 0;
function onEdit(index: number) {
    const tmpEntity: SeijidantaiPublishingSettingBaseEntityInterface | undefined = listLimit.value[index];

    if (undefined === tmpEntity) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    } else {
        editEntity.value = structuredClone(toRaw(tmpEntity));
        editIndex = index;
    }
}

function onAllView() {
    // 全選択になったときは下限を0に
    if (lineAll === editEntity.value.viewType) {
        editEntity.value.limitMyself = 0;
        editEntity.value.isMyselfSetting = true;
    }
}

function recieveKingaku(kingakuInput: number, index: number) {
    if (0 === index) {
        editEntity.value.underLimit = kingakuInput;
    } else {
        editEntity.value.limitMyself = kingakuInput;
    }
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

function onCancel() {
    history.back();
}
function onSave() {
    alert("設定を保存");
    onAllView();
    listLimit.value[editIndex] = structuredClone(toRaw(editEntity.value));
}

</script>
<template>

    <h1>収支報告書非表示設定</h1>

    <h3>編集対象年指定</h3>
    <div class="one-line">
        <div class="left-area">
            発生年
        </div>
        <div class="right-area">
            <select v-model="selectedYear" @change="getSetting">
                <option v-for="year in tableYearList" :key="year.value" :value="year.value">{{ year.text }}</option>
            </select>
        </div>
    </div>

    <h3>発生年・様式番号ごと設定</h3>
    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>発生年</th>
                    <th>様式番号</th>
                    <th>採用下限</th>
                    <th>法律表示下限</th>
                    <th>団体表示下限</th>
                    <th>表示方法</th>
                    <th>&nbsp;</th>
                </tr>
                <tr v-for="(entity, index) in listLimit">
                    <td>{{ entity.tableYear }}</td>
                    <td> {{ entity.youshikiKbn }}<br> {{ ShuushiDocV5YoushikiKbnConstants.getLabel(entity.youshikiKbn)
                    }}</td>
                    <td>{{ getSettingLabel(entity.isMyselfSetting) }}</td>
                    <td>{{ getKingakuString(entity.underLimit) }}</td>
                    <td>{{ getKingakuString(entity.limitMyself) }}</td>
                    <td> {{ getTypeLabel(entity.viewType) }}</td>
                    <td><button @click="onEdit(index)">編集</button></td>
                </tr>
            </tbody>
        </table>

    </div>

    <h3>編集対象</h3>
    <div class="one-line">
        <div class="left-area">
            発生年
        </div>
        <div class="right-area">
            {{ selectedYear }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            様式区分
        </div>
        <div class="right-area">
            {{ editEntity.youshikiKbn }}<span class="left-space"> {{
                ShuushiDocV5YoushikiKbnConstants.getLabel(editEntity.youshikiKbn) }}</span>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            法律表示下限
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.underLimit" :index="0" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            団体表示下限
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.limitMyself" :index="1" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            表示方法
        </div>
        <div class="right-area">
            <input type="radio" v-model="editEntity.viewType" :value="lineHide">表示しない<input type="radio"
                v-model="editEntity.viewType" :value="lineMasking" class="left-space">項目のみマスク表示(＊＊＊＊＊) <input
                type="radio" v-model="editEntity.viewType" :value="lineAll" class="left-space"
                @change="onAllView">全表示(0円も表示)
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            選択された下限
        </div>
        <div class="right-area">
            <input type="radio" v-model="editEntity.isMyselfSetting" value="false" :disabled="isRawSetting">法律設定<input
                type="radio" v-model="editEntity.isMyselfSetting" value="true" class="left-space"
                :disabled="isRawSetting">団体独自設定
        </div>
    </div>

    <!-- フッタ -->
    <div class="footer">
        <button class="footer-button" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

</template>
<style scoped></style>
