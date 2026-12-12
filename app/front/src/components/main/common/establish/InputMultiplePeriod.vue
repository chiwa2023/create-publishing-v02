<script setup lang="ts">
import { ref, type Ref } from 'vue';
import { DatePeriodDto, type DatePeriodDtoInterface } from '../../dto/establish/datePeriodDto';
import { MessageConstants, MessageView } from 'seijishikin-jp-normalize_common-tool';

//props,emit
// const props = defineProps<{ editDto: InputSekininshaDtoInterface }>();
const emits = defineEmits(["sendDatePeriodInterface", "sendCancelDatePeriod"]);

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
const MESS_PAGE_NAME: string = "複数期間指定";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

// 発生年
const tableYear: Ref<number> = ref(2024);

const minDate: string = tableYear.value + "-01-01";
const maxDate: string = tableYear.value + "-12-31";

const startDate: Ref<string> = ref(minDate);
const endDate: Ref<string> = ref(maxDate);

const prohibitDelete: Ref<boolean> = ref(false);
const indexEdit: Ref<number> = ref(0);

const list: Ref<DatePeriodDtoInterface[]> = ref([]);

function createDto(start: string, end: string): DatePeriodDtoInterface {
    const dto: DatePeriodDtoInterface = new DatePeriodDto();
    dto.dateStart = tableYear.value + "-" + start;
    dto.dateEnd = tableYear.value + "-" + end;
    return dto;
}

function onSet() {
    const tempDto: DatePeriodDtoInterface = list.value[indexEdit.value];
    tempDto.dateStart = startDate.value;
    tempDto.dateEnd = endDate.value;

    prohibitDelete.value = false;
}
function onStop() {
    startDate.value = minDate;
    endDate.value = maxDate;
    prohibitDelete.value = false;
}

function onCancel() {
    emits("sendCancelDatePeriod");
}

function onSave() {

    if (prohibitDelete.value) {
        infoLevel.value = MessageConstants.LEVEL_WARNING;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = "行編集中に親画面への送信はできません";
        return;
    }

    // ソートして渡す
    list.value.sort((a, b) => a.dateStart.localeCompare(b.dateStart, 'ja'));

    // 行内チェック
    for (let index = 0; index < list.value.length; index++) {
        if (new Date(list.value[index].dateEnd) < new Date(list.value[index].dateStart)) {
            infoLevel.value = MessageConstants.LEVEL_WARNING;
            messageType.value = MessageConstants.VIEW_OK;
            message.value = (index + 1) + "行目は開始日より終了日が先に設定されています。";
            return;
        }
    }

    // 行間チェック
    for (let index = 0; index < list.value.length - 1; index++) {

        const preDateString = list.value[index].dateEnd;
        const proDateString = list.value[index + 1].dateStart;
        const preDate = new Date(preDateString);
        const proDate = new Date(proDateString);
        if (preDate > proDate) {
            infoLevel.value = MessageConstants.LEVEL_WARNING;
            messageType.value = MessageConstants.VIEW_OK;
            message.value = "期間指定に誤りがあります。" + preDateString + "(" + (index + 1) + "行目終了日)と"
                + proDateString + "(" + (index + 2) + "行目開始日)";
            return;
        }
    }
    emits("sendDatePeriodInterface", list.value);
}

function onDelete(index: number) {
    list.value.splice(index, 1);
}
function onEdit(index: number) {
    // 該当行を編集窓にコピー
    const tempDto: DatePeriodDtoInterface = list.value[index];
    startDate.value = tempDto.dateStart;
    endDate.value = tempDto.dateEnd;
    prohibitDelete.value = true;
    indexEdit.value = index;
}

function onAdd() {
    // 追加してその行を編集
    list.value.push(createDto("01-01", "01-02"));
    onEdit(list.value.length - 1);
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}
</script>
<template>
    <h3>期間複数指定</h3>

    <div class="one-line">
        <div class="left-area">
            指定行の編集
        </div>
        <div class="right-area">
            <input type="date" v-model="startDate" :disabled="!prohibitDelete"> <span class="left-space">から</span>
            <input type="date" v-model="endDate" :min="minDate" :max="maxDate" class="left-space"
                :disabled="!prohibitDelete">
            <button @click="onSet" class="left-space" :disabled="!prohibitDelete">決定</button>
            <button @click="onStop" class="left-space" :disabled="!prohibitDelete">取り消し</button>
        </div>
    </div>

    <div class="one-line">

        <div class="left-area">
            期間
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <table>
                        <tbody>
                            <tr v-for="dto, index in list">
                                <td>{{ dto.dateStart }}</td>
                                <td>{{ dto.dateEnd }}</td>
                                <td><button @click="onDelete(index)" :disabled="prohibitDelete">削除</button></td>
                                <td><button @click="onEdit(index)" :disabled="prohibitDelete">編集</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <button @click="onAdd" :disabled="prohibitDelete">追加</button>
                </div>
            </div>
        </div>
    </div>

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

</template>
<style scoped></style>
