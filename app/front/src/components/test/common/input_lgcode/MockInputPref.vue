<script setup lang="ts">
import { ref, watch, type Ref } from 'vue';
import { MessageConstants, MessageView, SelectOptionStringDto, type SelectOptionStringDtoInterface } from 'seijishikin-jp-normalize_common-tool';

const props = defineProps<{ lgCode: string }>();
const emits = defineEmits(["sendPrefCode"]);

//仮
// よく使う定数
const BLANK: string = "";
// const INIT_NUMBER: number = 0;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "県コード入力モーダル";
const INIT_CALLER: string = "no branch";

// メッセージボックス表示定数
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

const lgCodeEdit: Ref<string> = ref(BLANK);;
const selectedPref: Ref<string> = ref(BLANK);
const prefOptions: Ref<SelectOptionStringDtoInterface[]> = ref([]);

watch(props, () => {
    lgCodeEdit.value = props.lgCode;
});

function onPrefSearch() {
    // 県名検索
}

function onChangePref() {

    lgCodeEdit.value = selectedPref.value;

    const selectDto: SelectOptionStringDtoInterface | undefined =
        prefOptions.value.filter((d) => d.value == lgCodeEdit.value)[0];
    let text = BLANK;
    if (undefined !== selectDto) {
        text = selectDto.text;
    }
    // 値が正であれ誤であれ、値そのものは常に同期する
    doEmit(lgCodeEdit.value, text);
}

function onDirectInput() {

    let text = BLANK;
    // 県名がセットできる場合はセット
    if (lgCodeEdit.value.length === 2) {
        const lgCodePref = lgCodeEdit.value.substring(0, 2);
        if (selectedPref.value !== lgCodePref) {
            const selectDto: SelectOptionStringDtoInterface | undefined =
                prefOptions.value.filter((d) => d.value == lgCodeEdit.value)[0];
            if (undefined !== selectDto) {
                selectedPref.value = lgCodeEdit.value;
                text = selectDto.text;
            } else {
                selectedPref.value = BLANK;
                text = BLANK;
            }
        }
    }

    // 値が正であれ誤であれ、値そのものは常に同期する
    doEmit(lgCodeEdit.value, text)
}

function onClickPart() {
    if (prefOptions.value.length < 1) {
        onPrefSearch();
    }
}

// emit送信専用
function doEmit(value: string, text: string) {

    const optionDto: SelectOptionStringDtoInterface = new SelectOptionStringDto();
    optionDto.value = value;
    optionDto.text = text;
    emits("sendPrefCode", optionDto);
}

function recieveSubmit() {
    // メッセージ表示後の分岐はない

    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}
</script>
<template>
    <input v-model="lgCodeEdit" type="text" class="short-input" @input="onDirectInput" @click="onClickPart"
        maxlength="2">

    <select v-model="selectedPref" class="left-space" @change="onChangePref" @click="onClickPart">
        <option v-for="dto in prefOptions" :value="dto.value">{{ dto.text }}</option>
    </select>

    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

</template>
<style scoped></style>
