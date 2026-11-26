<script setup lang="ts">
import { ShuushiDocV5KoufukinShishutsuConstants, ShuushiDocV5ReciptChounanConstants, ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';
import { BalancesheetOutcomeV05BaseEntity, type BalancesheetOutcomeV05BaseEntityInterface } from '../../../../entity/balancesheetOutcomeV05BaseEntity';
import { computed, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { SelectOptionNumberDto, type SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import KingakuView from '../../../kingaku/KingakuView.vue';

//props,emit
const props = defineProps<{ entity: BalancesheetOutcomeV05BaseEntityInterface, index: number }>();
const emits = defineEmits(["sendCancelShuushiEdit", "sendSaveShuushiEdit"]);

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

const editEntity: Ref<BalancesheetOutcomeV05BaseEntityInterface> = ref(new BalancesheetOutcomeV05BaseEntity());
watch(
    () => props.entity,
    (newEntity) => {
        if (newEntity) {
            editEntity.value = structuredClone(toRaw(newEntity));
        }
    },
    { immediate: true, deep: true }
);


// 交付金と徴難のリスト
const koufukinList: SelectOptionNumberDtoInterface[] = [];
koufukinList.push(createDto(ShuushiDocV5KoufukinShishutsuConstants.NO_SET, ShuushiDocV5KoufukinShishutsuConstants.NO_SET_TEXT))
koufukinList.push(createDto(ShuushiDocV5KoufukinShishutsuConstants.KOUFUKIN, ShuushiDocV5KoufukinShishutsuConstants.KOUFUKIN_TEXT))

const chounanList: SelectOptionNumberDtoInterface[] = [];
chounanList.push(createDto(ShuushiDocV5ReciptChounanConstants.NO_SET, ShuushiDocV5ReciptChounanConstants.NO_SET_TEXT))
chounanList.push(createDto(ShuushiDocV5ReciptChounanConstants.MOKUTEKISHO, ShuushiDocV5ReciptChounanConstants.MOKUTEKISHO_TEXT))
chounanList.push(createDto(ShuushiDocV5ReciptChounanConstants.CHOUNAN_MEISAI, ShuushiDocV5ReciptChounanConstants.CHOUNAN_MEISAI_TEXT))

function createDto(value: number, text: string): SelectOptionNumberDtoInterface {

    const dto: SelectOptionNumberDtoInterface = new SelectOptionNumberDto();
    dto.value = value;
    dto.text = text;
    return dto;
}

function recieveKingaku(kingaku: number) {
    editEntity.value.kingaku = kingaku;
}

function onCancel() {
    emits('sendCancelShuushiEdit');
}

function onSave() {
    emits('sendSaveShuushiEdit', editEntity.value, props.index);
}

const kanrenshaName: ComputedRef<string> = computed(() => editEntity.value.kanrenshaName + " (" + editEntity.value.kanrenshaCode + ")");

</script>
<template>
    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI_TEXT }}</h3><br>

    <div class="one-line">
        <div class="left-area">
            日付
        </div>
        <div class="right-area">
            {{ editEntity.accrualDateValueString }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            支出の目的
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.itemName">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            金額
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.kingaku" :index="0" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            支出先名称
        </div>
        <div class="right-area">
            {{ kanrenshaName }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            支出先住所
        </div>
        <div class="right-area">
            {{ editEntity.kanrenshaAddress }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            備考
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.bikou" class="max-input">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            領収書を徴しがたかったもの
        </div>
        <div class="right-area">
            <select v-model="editEntity.flgRyoushuusho">
                <option v-for="dto in chounanList" :value="dto.value">{{ dto.text }}</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            交付金にかかる支出
        </div>
        <div class="right-area">
            <select v-model="editEntity.flgKouufukin">
                <option v-for="dto in koufukinList" :value="dto.value">{{ dto.text }}</option>
            </select>
        </div>
    </div>

    <div class="footer">
        <!-- 収支報告書に人件費のプレビューはない -->
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
