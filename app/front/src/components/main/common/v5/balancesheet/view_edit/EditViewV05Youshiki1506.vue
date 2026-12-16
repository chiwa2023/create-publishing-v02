<script setup lang="ts">
import { computed, onMounted, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { useRouter } from 'vue-router';
import { BalancesheetOutcomeV05BaseEntity, type BalancesheetOutcomeV05BaseEntityInterface } from '../../../../entity/balancesheetOutcomeV05BaseEntity';
import { AllSheet0715ExpenseDto, Row071415OrdinaryExpensesDto, RowShitoCoreDto, Sheet071506OtherBusinessExpensesDto, Sheet0804Dto, ShuushiDocV5KoufukinShishutsuConstants, ShuushiDocV5ReciptChounanConstants, ShuushiDocV5YoushikiKbnConstants, type AllSheet0715ExpenseDtoInterface, type Row071415OrdinaryExpensesDtoInterface, type RowShitoCoreDtoInterface, type Sheet071506OtherBusinessExpensesDtoInterface, type Sheet0804DtoInterface } from 'seijishikin-jp-normalize';
import { getErrorUniqueIdMessage, MessageConstants, MessageView, SelectOptionNumberDto, type SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import KingakuView from '../../../kingaku/KingakuView.vue';
import RoutePathConstants from '../../../../../../routePathConstants.ts';
import getKingakuString from '../../../../utils/getKingakuString.ts';
import type { KeizokujigyouOptionDtoInterface } from '../../../../dto/keizokujigyou/keizokujigyouOptionDto.ts';
import mockGetJigyouList from '../../../../../test/pages/keizokujigyou/mockGetJigyouList.ts';


//props,emit
const props = defineProps<{ entity: BalancesheetOutcomeV05BaseEntityInterface, index: number }>();
const emits = defineEmits(["sendCancelShuushiEdit", "sendSaveShuushiEdit"]);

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
const MESS_PAGE_NAME: string = "政治資金収支報告書編集";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

// TODO ユーザ情報から編集中団体の当年交付金入金状態を取得して設定
// 当年に交付金の入金がない場合は、交付金特有のパラメータは使わせない
const hasKoufukin: Ref<boolean> = ref(false);

// 編集Entity
const editEntity: Ref<BalancesheetOutcomeV05BaseEntityInterface> = ref(new BalancesheetOutcomeV05BaseEntity());

// 事業リスト
const bussinessList: Ref<KeizokujigyouOptionDtoInterface[]> = ref([]);
onMounted(() => {
    // 選択できる継続事業を様式番号でフィルタ
    bussinessList.value = mockGetJigyouList()
        .filter((e) => getTypeShishutsu(e.keizokuJigyouType) === "15_3");
});
// 事業タイプの支出部分を抜き出し
function getTypeShishutsu(type: string): string {
    return type.split("-")[1];
}

const isDataKoufukin: ComputedRef<boolean> = computed(() => {
    // 交付金の収入がない場合
    if (!hasKoufukin.value) {
        return false;
    }
    if (editEntity.value.flgKouufukin) {
        return true;
    } else {
        // 交付金があると指定しないと機能制限がある
        return false;
    }
});


watch(
    () => props.entity,
    (newEntity) => {
        if (newEntity) {
            editEntity.value = structuredClone(toRaw(newEntity));
            // 交付金フラグが立っている場合はそちらを尊重
            if (editEntity.value.flgKouufukin && (!hasKoufukin.value)) {
                hasKoufukin.value = true;
            }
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

function recieveKingaku(kingaku: number, index: number) {
    if (0 === index) {
        editEntity.value.kingaku = kingaku;
    }
    if (1 === index) {
        editEntity.value.kingakuKoufukin = kingaku;
    }
    // 常に自基金充当は膳金額から交付金充当を差し引いた金額
    editEntity.value.kingakuMyFund = editEntity.value.kingaku - editEntity.value.kingakuKoufukin;
}

function onCancel() {
    emits('sendCancelShuushiEdit');
}

function onSave() {
    emits('sendSaveShuushiEdit', editEntity.value, props.index);
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

const router = useRouter();
function onPreviewShuushi() {

    const viewDto: Ref<AllSheet0715ExpenseDtoInterface> = ref(new AllSheet0715ExpenseDto());

    const sheet: Sheet071506OtherBusinessExpensesDtoInterface = new Sheet071506OtherBusinessExpensesDto();
    sheet.himoku = editEntity.value.himoku;
    sheet.pageTotal = editEntity.value.kingaku;
    sheet.sonotaTotal = "";

    const rowDto: Row071415OrdinaryExpensesDtoInterface = new Row071415OrdinaryExpensesDto();
    rowDto.ichirenNo = 1;
    rowDto.mokuteki = editEntity.value.itemName;
    rowDto.accrualDate = editEntity.value.accrualDateValueString; // 実際は和暦
    rowDto.kingaku = editEntity.value.kingaku;
    rowDto.name = kanrenshaName.value;
    rowDto.jusho = editEntity.value.kanrenshaAddress;
    rowDto.bikou = editEntity.value.bikou;
    rowDto.flgKouufukin = editEntity.value.flgKouufukin;
    rowDto.flgRyoushuusho = editEntity.value.flgRyoushuusho;

    sheet.list.push(rowDto);
    viewDto.value.allSheetKbn071506Dto.list.push(sheet);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_1506,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}


function onPreviewShito() {

    const viewDto: Ref<Sheet0804DtoInterface> = ref(new Sheet0804Dto());

    // 交付金が入っている時しか表示できないようにしているので金額に関する修正は不要

    viewDto.value.amountAll = editEntity.value.kingaku;
    viewDto.value.amountAllKoufukin = editEntity.value.kingakuKoufukin;
    viewDto.value.amountAllMyFunds = editEntity.value.kingakuMyFund;

    viewDto.value.himoku = editEntity.value.himoku;

    viewDto.value.sonotaAmount = 0;
    viewDto.value.sonotaKoufukin = BLANK;
    viewDto.value.sonotaMyFunds = BLANK;

    const row: RowShitoCoreDtoInterface = new RowShitoCoreDto();
    row.accrualDate = editEntity.value.accrualDateValueString;
    row.address = editEntity.value.kanrenshaAddress;
    row.amountAll = editEntity.value.kingaku;
    row.amountKoufukin = editEntity.value.kingakuKoufukin;
    row.amountMyFunds = editEntity.value.kingakuMyFund;
    row.bikou = editEntity.value.bikou;
    row.flgCollectRecipt = editEntity.value.flgRyoushuusho;
    row.payeeName = kanrenshaName.value;
    row.rowNo = 1
    row.usageItem = editEntity.value.itemName;

    viewDto.value.list.push(row);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHITO_V05_1506,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}

// 交付金機能を交付金の入金がない場合は基本的には元からカットする
const disabledForceKoufukin: Ref<boolean> = ref(!hasKoufukin.value);
function onForceKoufukin() {

    if (hasKoufukin.value) {
        infoLevel.value = MessageConstants.LEVEL_WARNING;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = "交付金の入金がありませんが、交付金の支出が設定されます。今後交付金の入金がないと誤記載となります";
    } else {
        // 必ず交付金フラグを初期化する
        editEntity.value.flgKouufukin = ShuushiDocV5KoufukinShishutsuConstants.NO_SET;
    }
}


const kanrenshaName: ComputedRef<string> = computed(() => editEntity.value.kanrenshaName + " (" + editEntity.value.kanrenshaCode + ")");

function onJigyouChange() {
    const tmpDto: KeizokujigyouOptionDtoInterface | undefined = bussinessList.value.filter((e) => e.value === editEntity.value.keizokuJigyouCode)[0];
    if (undefined === tmpDto) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(editEntity.value.keizokuJigyouCode);
    } else {
        editEntity.value.keizokuJigyouName = tmpDto.text;
        editEntity.value.keizokuJigyouType = tmpDto.keizokuJigyouType;
    }
}
</script>
<template>
    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI_TEXT }}</h3><br>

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
            費目
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.himoku">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            継続事業
        </div>
        <div class="right-area">
            <select v-model="editEntity.keizokuJigyouCode" @change="onJigyouChange">
                <option v-for="dto in bussinessList" :value="dto.value">{{ dto.text }}</option>
            </select>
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

    <div v-if="isDataKoufukin" class="one-line">
        <div class="left-area">
            金額(交付金充当)
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.kingakuKoufukin" :index="1" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <div v-if="isDataKoufukin" class="one-line">
        <div class="left-area">
            金額(自団体充当)
        </div>
        <div class="right-area">
            {{ getKingakuString(editEntity.kingakuMyFund) }}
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
            <select v-model="editEntity.flgKouufukin" :disabled="!hasKoufukin">
                <option v-for="dto in koufukinList" :value="dto.value">{{ dto.text }}</option>
            </select>
            <span v-if="disabledForceKoufukin" class="left-space">
                <input type="checkbox" v-model="hasKoufukin" @change="onForceKoufukin">交付金の入金がなくても支出する
            </span>
        </div>
    </div>

    <div class="footer">
        <button class="footer-button" @click="onPreviewShuushi">紙形式でプレビュー(収支報告書)</button>
        <button v-if="isDataKoufukin" class="footer-button left-space" @click="onPreviewShito">紙形式でプレビュー(使途報告書)</button>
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
