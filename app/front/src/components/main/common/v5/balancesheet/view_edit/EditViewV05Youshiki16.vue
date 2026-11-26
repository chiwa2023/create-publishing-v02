<script setup lang="ts">
import { computed, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { BalancesheetOutcomeV05BaseEntity, type BalancesheetOutcomeV05BaseEntityInterface } from '../../../../entity/balancesheetOutcomeV05BaseEntity';
import { useRouter } from 'vue-router';
import { AllSheet0716RelatedToGrantsDtoDto, Row071600ExpendituresGrantsDto, ShuushiDocV5YoushikiKbnConstants, type AllSheet0716RelatedToGrantsDtoDtoInterface, type Row071600ExpendituresGrantsDtoInterface } from 'seijishikin-jp-normalize';
import KingakuView from '../../../kingaku/KingakuView.vue';
import RoutePathConstants from '../../../../../../routePathConstants.ts';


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

    const viewDto: Ref<AllSheet0716RelatedToGrantsDtoDtoInterface> = ref(new AllSheet0716RelatedToGrantsDtoDto());

    viewDto.value.sheet071600ExpendituresRelatedToGrantsDto.pageTotal = editEntity.value.kingaku;
    const dto: Row071600ExpendituresGrantsDtoInterface = new Row071600ExpendituresGrantsDto();
    dto.ichirenNo = 1;
    dto.shishutsuKoumoku = editEntity.value.itemName;
    dto.accrualDate = editEntity.value.accrualDateValueString; // 実際は和暦
    dto.kingaku = editEntity.value.kingaku;
    dto.honShibuName = kanrenshaName.value;
    dto.jusho = editEntity.value.kanrenshaAddress;
    dto.biko = editEntity.value.bikou;

    viewDto.value.sheet071600ExpendituresRelatedToGrantsDto.list.push(dto);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_16,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}

const kanrenshaName: ComputedRef<string> = computed(() => editEntity.value.kanrenshaName + " (" + editEntity.value.kanrenshaCode + ")");

</script>
<template>
    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU_TEXT }}</h3><br>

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
            支出項目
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

    <div class="footer">
        <button class="footer-button" @click="onPreview">紙形式でプレビュー</button>
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>
</template>
<style scoped></style>
