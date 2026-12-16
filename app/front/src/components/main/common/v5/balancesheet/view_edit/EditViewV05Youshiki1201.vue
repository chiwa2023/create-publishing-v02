<script setup lang="ts">
import { computed, onMounted, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { BalancesheetIncomeV05BaseEntity, type BalancesheetIncomeV05BaseEntityInterface } from '../../../../entity/balancesheetIncomeV05BaseEntity.ts';
import { AllSheet0712PartyMediationDto, Row070812MediationDto, Sheet071201MediationPartyPersonalDto, ShuushiDocV5YoushikiEdaIncomeConstants, ShuushiDocV5YoushikiKbnConstants, type AllSheet0712PartyMediationDtoInterface, type Row070812MediationDtoInterface, type Sheet071201MediationPartyPersonalDtoInterface } from 'seijishikin-jp-normalize';
import RoutePathConstants from '../../../../../../routePathConstants.ts';
import { useRouter } from 'vue-router';
import KingakuView from '../../../kingaku/KingakuView.vue';
import type { KeizokujigyouOptionDtoInterface } from '../../../../dto/keizokujigyou/keizokujigyouOptionDto.ts';
import mockGetJigyouList from '../../../../../test/pages/keizokujigyou/mockGetJigyouList.ts';
import { getErrorUniqueIdMessage, MessageConstants, MessageView } from 'seijishikin-jp-normalize_common-tool';

//props,emit
const props = defineProps<{ entity: BalancesheetIncomeV05BaseEntityInterface, index: number }>();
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
const MESS_PAGE_NAME: string = "収入パーティあっせん(12)・個人編集";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

// TODO ログインしているユーザから持ってくる
const tableYear: Ref<number> = ref(2027);
const periodString: ComputedRef<string> = computed(() => startDate.value + "～" + endDate.value);
const startDate: Ref<string> = ref(tableYear.value + "-01-01");
const endDate: Ref<string> = ref(tableYear.value + "-12-31");

// 編集Entity
const editEntity: Ref<BalancesheetIncomeV05BaseEntityInterface> = ref(new BalancesheetIncomeV05BaseEntity());

// 事業リスト
const bussinessList: Ref<KeizokujigyouOptionDtoInterface[]> = ref([]);
onMounted(() => {
    // 選択できる継続事業を様式番号でフィルタ
    bussinessList.value = mockGetJigyouList()
        .filter((e) => e.keizokuJigyouType.startsWith(String(ShuushiDocV5YoushikiKbnConstants.PARTY_ASSEN)));
});

watch(
    () => props.entity,
    (newEntity) => {
        if (newEntity) {
            editEntity.value = structuredClone(toRaw(newEntity));
            editEntity.value.itemName = "政治資金パーティあっせん";
            if (BLANK !== editEntity.value.periodMediate) {
                const periodArray: string[] = editEntity.value.periodMediate.split("～");
                if (undefined !== periodArray[0]) {
                    startDate.value = periodArray[0];
                }
                if (undefined !== periodArray[1]) {
                    endDate.value = periodArray[1];
                }
            }
        }
    },
    { immediate: true, deep: true }
);

function recieveKingaku(kingaku: number) {
    editEntity.value.kingaku = kingaku;
}

function onCancel() {
    emits('sendCancelShuushiEdit');
}

function onSave() {
    editEntity.value.periodMediate = periodString.value;
    emits('sendSaveShuushiEdit', editEntity.value, props.index);
}


const router = useRouter();
function onPreview() {

    const viewDto: Ref<AllSheet0712PartyMediationDtoInterface> = ref(new AllSheet0712PartyMediationDto());

    const sheet: Sheet071201MediationPartyPersonalDtoInterface = new Sheet071201MediationPartyPersonalDto();
    sheet.sortNo = "1";
    sheet.partyName = editEntity.value.kaisaiBasho;
    sheet.pageTotal = editEntity.value.kingaku;

    const dto: Row070812MediationDtoInterface = new Row070812MediationDto;
    dto.ichirenNo = 1;
    dto.name = kifusha.value;
    dto.kingaku = editEntity.value.kingaku;
    dto.accrualDate = editEntity.value.accrualDateValueString; // 正式出力時は和暦
    dto.periodMediate = periodString.value; // 書式がある 
    dto.juusho = editEntity.value.kanrenshaAddress;
    dto.shokugyou = editEntity.value.kanrenshaShokugyou;
    dto.bikou = editEntity.value.bikou;
    dto.tohshibangou = editEntity.value.tohshibangou;

    sheet.list.push(dto);

    viewDto.value.allSheetKbn071201Dto.list.push(sheet);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_1201,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}

const kifusha: ComputedRef<string> = computed(() => editEntity.value.kanrenshaName + "(" + editEntity.value.kanrenshaCode + ")");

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
function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}
</script>
<template>
    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.PARTY_ASSEN_TEXT }} {{
        ShuushiDocV5YoushikiEdaIncomeConstants.PERSON_TEXT }}</h3><br>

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
            項目名
        </div>
        <div class="right-area">
            {{ editEntity.itemName }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            政治資金パーティ名
        </div>
        <div class="right-area">
            <!-- TODO 継続事業実施次第入れ替え -->
            <input type="text" v-model="editEntity.kaisaiBasho">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            寄付をあっせんした代表者
        </div>
        <div class="right-area">
            {{ kifusha }}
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
            集めた期間
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="text" v-model="periodString" class="max-input" disabled="true">
                </div>
                <div>
                    <input type="date" v-model="startDate"> <span class="left-space">から</span>
                    <input type="date" v-model="endDate" class="left-space"> <span class="left-space">まで</span>

                </div>
            </div>
        </div>
    </div>


    <div class="one-line">
        <div class="left-area">
            住所
        </div>
        <div class="right-area">
            {{ editEntity.kanrenshaAddress }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            職業
        </div>
        <div class="right-area">
            {{ editEntity.kanrenshaShokugyou }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            備考
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.bikou">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            通し番号
        </div>
        <div class="right-area">
            <input type="number" v-model="editEntity.tohshibangou">
        </div>
    </div>

    <div class="footer">
        <button class="footer-button" @click="onPreview">紙形式でプレビュー</button>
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
