<script setup lang="ts">
import { onMounted, ref, toRaw, watch, type Ref } from 'vue';
import { BalancesheetIncomeV05BaseEntity, type BalancesheetIncomeV05BaseEntityInterface } from '../../../../entity/balancesheetIncomeV05BaseEntity';
import { AllSheet0710SpecificPartyDto, Row071000SpecificPartyDto, ShuushiDocV5YoushikiKbnConstants, type AllSheet0710SpecificPartyDtoInterface, type Row071000SpecificPartyDtoInterface } from 'seijishikin-jp-normalize';
import RoutePathConstants from '../../../../../../routePathConstants';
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
const MESS_PAGE_NAME: string = "収入特定パーティ(10)・政治団体編集";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

// 編集Entity
const editEntity: Ref<BalancesheetIncomeV05BaseEntityInterface> = ref(new BalancesheetIncomeV05BaseEntity());

// 事業リスト
const bussinessList: Ref<KeizokujigyouOptionDtoInterface[]> = ref([]);
onMounted(() => {
    // 選択できる継続事業を様式番号でフィルタ
    bussinessList.value = mockGetJigyouList()
        .filter((e) => e.keizokuJigyouType.startsWith(String(ShuushiDocV5YoushikiKbnConstants.TOKUTEI_PARTY)));
});


watch(
    () => props.entity,
    (newEntity) => {
        if (newEntity) {
            editEntity.value = structuredClone(toRaw(newEntity));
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
    emits('sendSaveShuushiEdit', editEntity.value, props.index);
}


const router = useRouter();
function onPreview() {

    const viewDto: Ref<AllSheet0710SpecificPartyDtoInterface> = ref(new AllSheet0710SpecificPartyDto());
    viewDto.value.sheet071000SpecificPartyDto.pageTotal = editEntity.value.kingaku;
    const dto: Row071000SpecificPartyDtoInterface = new Row071000SpecificPartyDto();
    dto.ichirenNo = 1;
    dto.partyName = editEntity.value.itemName;
    dto.kingaku = editEntity.value.kingaku;
    dto.accrualDate = editEntity.value.accrualDateValueString; // 正式出力時は和暦
    dto.kaisaiBasho = editEntity.value.kaisaiBasho;
    dto.shiharaisu = editEntity.value.shiharaisu;
    dto.bikou = editEntity.value.bikou;
    viewDto.value.sheet071000SpecificPartyDto.list.push(dto);


    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_10,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');

}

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
    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.TOKUTEI_PARTY_TEXT }}</h3><br>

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
            パーティの名称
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
            支払人数
        </div>
        <div class="right-area">
            <input type="number" v-model="editEntity.shiharaisu">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            パーティの開催場所
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.kaisaiBasho">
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
