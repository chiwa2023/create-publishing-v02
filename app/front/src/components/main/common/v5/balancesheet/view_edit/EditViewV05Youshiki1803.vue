<script setup lang="ts">
import { computed, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { BalancesheetEstateV05BaseEntity, type BalancesheetEstateV05BaseEntityInterface } from '../../../../entity/balancesheetEstateV05BaseEntity';
import { AllSheet0718AssetsDto, Row071800ClassificationAssetsDto, ShuushiDocV5YoushikiEdaShisanConstants, ShuushiDocV5YoushikiKbnConstants, type AllSheet0718AssetsDtoInterface, type Row071800ClassificationAssetsDtoInterface } from 'seijishikin-jp-normalize';
import KingakuView from '../../../kingaku/KingakuView.vue';
import { useRouter } from 'vue-router';
import RoutePathConstants from '../../../../../../routePathConstants.ts';

//props,emit
const props = defineProps<{ entity: BalancesheetEstateV05BaseEntityInterface, index: number }>();
const emits = defineEmits(["sendCancelEstateEdit", "sendSaveEstateEdit"]);

// よく使う定数
const BLANK: string = "";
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


const editEntity: Ref<BalancesheetEstateV05BaseEntityInterface> = ref(new BalancesheetEstateV05BaseEntity());

/* ここから様式区分特有処理 */
const areaNum: Ref<number> = ref(INIT_NUMBER);
const areaUnit: Ref<string> = ref(BLANK);
const SPLITER = " ";
const goodBikou: ComputedRef<string> = computed(() => {
    return areaNum.value + SPLITER + areaUnit.value;
});

watch(
    () => props.entity,
    (newEntity) => {
        if (newEntity) {
            editEntity.value = structuredClone(toRaw(newEntity));
            if (BLANK !== editEntity.value.bikou) {
                const bikouString: string[] = editEntity.value.bikou.split(SPLITER);
                if (undefined !== bikouString[0]) {
                    areaNum.value = parseInt(bikouString[0]);
                }
                if (undefined !== bikouString[1]) {
                    areaUnit.value = bikouString[1];
                }
            }
        }
    },
    { immediate: true, deep: true }
);

function onCancel() {
    emits('sendCancelEstateEdit');
}

function onSave() {
    editEntity.value.bikou = goodBikou.value;
    emits('sendSaveEstateEdit', editEntity.value, props.index);
}

function recieveKingaku(kingaku: number) {
    editEntity.value.kingaku = kingaku;
}

const router = useRouter();
function onPreview() {

    const viewDto: Ref<AllSheet0718AssetsDtoInterface> = ref(new AllSheet0718AssetsDto());

    const dto: Row071800ClassificationAssetsDtoInterface = new Row071800ClassificationAssetsDto();
    dto.ichirenNo = 1;
    dto.tekiyou = editEntity.value.tekiyou;
    dto.accrualDate = editEntity.value.accrualDateValueString; // 実際には和暦
    dto.kingaku = editEntity.value.kingaku;
    dto.biko = goodBikou.value;
    viewDto.value.allSheetKbn071803Dto.sheet071803SurfaceRightsAmongAssetsDto.list.push(dto);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_1803,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}


</script>
<template>

    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.ESTATE_TEXT }} {{
        ShuushiDocV5YoushikiEdaShisanConstants.CHIJOUKEN_TEXT }}</h3><br>

    <div class="one-line">
        <div class="left-area">
            日付(取得日)
        </div>
        <div class="right-area">
            {{ editEntity.accrualDateValueString }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            摘要(所在)
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.tekiyou" class="name-input" placeholder="権利所有か所の住所">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            金額(取得時の価格)
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.kingaku" :index="0" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            備考(面積)
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="text" v-model="goodBikou" disabled="true">
                </div>
                <div>
                    <input type="number" v-model="areaNum">
                    <select v-model="areaUnit" class="left-space">
                        <option>㎡</option>
                        <option>a</option>
                        <option>ha</option>
                        <option>坪</option>
                        <option>歩</option>
                        <option>畝</option>
                        <option>反</option>
                        <option>町</option>
                    </select>
                </div>
            </div>
        </div>
    </div>

    <div class="footer">
        <button class="footer-button" @click="onPreview">紙形式でプレビュー</button>
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
