<script setup lang="ts">
import { ShuushiDocV5YoushikiEdaIncomeConstants, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants, ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';
import { SelectOptionNumberDto, type SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { computed, onMounted, ref, watch, type ComputedRef, type Ref } from 'vue';

//props,emit
const props = defineProps<{ youshikiKbn: number, youshikiKbnEda: number, index: number }>();
const emits = defineEmits(["sendYoushikiKbnInterface"]);

// よく使う定数
// const BLANK: string = "";
const INIT_NUMBER: number = 0;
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

const youshikiKbn: Ref<number> = ref(INIT_NUMBER);
const youshikiKbnEda: Ref<number> = ref(INIT_NUMBER);

onMounted(() => {
    youshikiKbn.value = props.youshikiKbn;
    // 様式区分によって枝区分リスト入れ替え
    listKbnEda.value = setEdaList(youshikiKbn.value);
    youshikiKbnEda.value = props.youshikiKbnEda;
});
watch(props, () => {
    youshikiKbn.value = props.youshikiKbn;
    // 様式区分によって枝区分リスト入れ替え
    listKbnEda.value = setEdaList(youshikiKbn.value);
    youshikiKbnEda.value = props.youshikiKbnEda;
});

const listYoushikiKbn: Ref<SelectOptionNumberDtoInterface[]> = ref([]);
const listKbnEda: Ref<SelectOptionNumberDtoInterface[]> = ref([]);

// 未選択
listYoushikiKbn.value.push(createOptionDto(ShuushiDocV5YoushikiEdaIncomeConstants.NO_SET, "未設定"));
// 機関誌の発行その他 
listYoushikiKbn.value.push(createOptionDto(ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI, ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI_TEXT));
// 借入金
listYoushikiKbn.value.push(createOptionDto(ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI, ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI_TEXT));
// 本部または支部からの交付金
listYoushikiKbn.value.push(createOptionDto(ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU, ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU_TEXT));

// 経常経費
const listKbnEdaKeijouKeihi: SelectOptionNumberDtoInterface[] = [];
listKbnEdaKeijouKeihi.push(createOptionDto(ShuushiDocV5YoushikiEdaIncomeConstants.NO_SET, ShuushiDocV5YoushikiEdaIncomeConstants.NO_SET_TEXT));
listKbnEdaKeijouKeihi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.JINKENHI, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.JINKENHI_TEXT));
listKbnEdaKeijouKeihi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.KOUNETSUSUI, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.KOUNETSUSUI_TEXT));
listKbnEdaKeijouKeihi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.BIHIN_SHOUMOUHIN, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.BIHIN_SHOUMOUHIN_TEXT));
listKbnEdaKeijouKeihi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.JIMUSHO, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.JIMUSHO_TEXT));

// 政治活動費
const listKbnEdaSeijiKatsudouhi: SelectOptionNumberDtoInterface[] = [];
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaIncomeConstants.NO_SET, ShuushiDocV5YoushikiEdaIncomeConstants.NO_SET_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SOSHIKI_KATSUDOU, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SOSHIKI_KATSUDOU_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SENKYO_KANKEI, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SENKYO_KANKEI_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.KIKANSHI_HAKKOU, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.KIKANSHI_HAKKOU_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SENDEN, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SENDEN_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.PARTY_KAISAI, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.PARTY_KAISAI_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.OTHER_JIGYOU, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.OTHER_JIGYOU_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.CHOUSA_KENKYU, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.CHOUSA_KENKYU_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.KIFU_KOUFUKIN, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.KIFU_KOUFUKIN_TEXT));
listKbnEdaSeijiKatsudouhi.push(createOptionDto(ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SONOTA_KEIHI, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.OTHER_JIGYOU_TEXT));

// 交付金支出
const listKbnEdaKoufukin: SelectOptionNumberDtoInterface[] = [];
listKbnEdaKoufukin.push(createOptionDto(ShuushiDocV5YoushikiEdaIncomeConstants.NO_SET, ShuushiDocV5YoushikiEdaIncomeConstants.NO_SET_TEXT));

function createOptionDto(value: number, text: string): SelectOptionNumberDtoInterface {
    const dto: SelectOptionNumberDtoInterface = new SelectOptionNumberDto();
    dto.value = value;
    dto.text = text;
    return dto;
}

function setEdaList(edaKbn: number): SelectOptionNumberDtoInterface[] {

    switch (edaKbn) {
        case ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI:
            return listKbnEdaKeijouKeihi;
        case ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI:
            return listKbnEdaSeijiKatsudouhi;
        case ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU:
            return listKbnEdaKoufukin;
    }
    return [];
}

const disableKbnEda: ComputedRef<boolean> = computed(() => {
    // 交付金の支出(16)では様式区分を使用しない
    if (ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI == youshikiKbn.value
        || ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI == youshikiKbn.value
    ) {
        return false;
    } else {
        return true;
    }
});

function onYoushikiSelect() {

    switch (youshikiKbn.value) {
        case ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI:
            listKbnEda.value = listKbnEdaKeijouKeihi;
            break;
        case ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI:
            listKbnEda.value = listKbnEdaSeijiKatsudouhi;
            break;
        case ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU:
            listKbnEda.value = listKbnEdaKoufukin;
            break;
    }

    emits("sendYoushikiKbnInterface", youshikiKbn.value, youshikiKbnEda.value, props.index);
}

const width: ComputedRef<string> = computed(() => {

    if (0 <= props.index) {
        // テーブルセルの時はいっぱいまで
        return "width: 100%;";
    } else {
        // 入力項目としてはほどほどのサイズで
        return "width: 75%;";
    }
}); 
</script>
<template>
    <div class="form-group-vertical">
        <select v-model="youshikiKbn" @change="onYoushikiSelect" :style="width">
            <option v-for="dto in listYoushikiKbn" :key="dto.value" :value="dto.value"> {{ dto.text }}</option>
        </select>
        <select v-model="youshikiKbnEda" :disabled="disableKbnEda" style="width: 50%;" @change="onYoushikiSelect">
            <option v-for="dto in listKbnEda" :key="dto.value" :value="dto.value"> {{ dto.text }}</option>
        </select>
    </div>
</template>
<style scoped></style>
