<script setup lang="ts">
import { computed, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { BalancesheetEstateV05BaseEntity, type BalancesheetEstateV05BaseEntityInterface } from '../../../../entity/balancesheetEstateV05BaseEntity';
import { AllSheet0718AssetsDto, Row071800ClassificationAssetsDto, ShuushiDocV5YoushikiEdaShisanConstants, ShuushiDocV5YoushikiKbnConstants, type AllSheet0718AssetsDtoInterface, type Row071800ClassificationAssetsDtoInterface } from 'seijishikin-jp-normalize';
import KingakuView from '../../../kingaku/KingakuView.vue';
import { useRouter } from 'vue-router';
import RoutePathConstants from '../../../../../../routePathConstants.ts';
import { SelectOptionStringDto, type SelectOptionStringDtoInterface } from 'seijishikin-jp-normalize_common-tool';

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
const SPLITER = " ";
const shoukenName: Ref<string> = ref(BLANK);
const shoukenNum: Ref<number> = ref(INIT_NUMBER);
const shoukenUnit: Ref<string> = ref(BLANK);
const shoukenUnitSub: Ref<string> = ref(SPLITER);
const unitSubList: Ref<SelectOptionStringDtoInterface[]> = ref([]);
const NO_SET: string = "未設定";
unitSubList.value.push(createDto(NO_SET));
unitSubList.value.push(createDto("株"));
unitSubList.value.push(createDto("口"));
unitSubList.value.push(createDto("枚"));

const unitSubListString: Ref<string[]> = ref([]);
for (const dto of unitSubList.value) {
    unitSubListString.value.push(dto.text);
}

const shoukenType: Ref<string> = ref(BLANK);


function createDto(value: string): SelectOptionStringDtoInterface {

    const dto: SelectOptionStringDtoInterface = new SelectOptionStringDto();
    dto.value = value;
    dto.text = value;
    return dto;
}

const goodBikou: ComputedRef<string> = computed(() => {
    const unit: string = NO_SET === shoukenUnitSub.value ? shoukenUnit.value : shoukenUnitSub.value;
    return shoukenName.value.replaceAll(SPLITER, BLANK) + SPLITER + shoukenNum.value + SPLITER + unit.replaceAll(SPLITER, BLANK);
});

watch(
    () => props.entity,
    (newEntity) => {
        if (newEntity) {
            editEntity.value = structuredClone(toRaw(newEntity));
            if (BLANK !== editEntity.value.bikou) {
                const bikouString: string[] = editEntity.value.bikou.split(SPLITER);
                // 最初の半角スペースまでは銘柄
                if (undefined !== bikouString[0]) {
                    shoukenName.value = bikouString[0];
                }
                // 2件目の半角スペースまでは数量
                if (undefined !== bikouString[1]) {
                    shoukenNum.value = parseInt(bikouString[1]);
                }
                // 最後は単位
                if (undefined !== bikouString[2]) {
                    if (unitSubListString.value.includes(bikouString[2])) {
                        shoukenUnitSub.value = bikouString[2];
                    } else {
                        shoukenUnit.value = bikouString[2];
                        shoukenUnitSub.value = NO_SET;
                    }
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
    viewDto.value.allSheetKbn071807Dto.sheet071807SecuritiesAmongAssetsDto.list.push(dto);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_1807,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}

const disabledUnitFree: Ref<boolean> = ref(false);
function onChangeUnitSub() {
    // 未設定を選択されたら自由記述を有効にして、未選択でない場合は自由記述を使用不可にして初期化
    if (NO_SET === shoukenUnitSub.value) {
        disabledUnitFree.value = false;
    } else {
        disabledUnitFree.value = true;
        shoukenUnit.value = BLANK;
    }
}
function onCopyShoukenType() {
    editEntity.value.tekiyou = shoukenType.value;
}
</script>
<template>

    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.ESTATE_TEXT }} {{
        ShuushiDocV5YoushikiEdaShisanConstants.YUUKA_SHOKEN_TEXT }}</h3><br>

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
            摘要
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.tekiyou">
            <select v-model="shoukenType" class="left-space" @change="onCopyShoukenType">
                <option>ビール券・お米券などの物品の金券</option>
                <option>株券</option>
                <option>新株予約権</option>
                <option>国債</option>
                <option>地方債</option>
                <option>社債</option>
                <option>投資信託の受益証券</option>
                <option>投資証券(J-REITの投資口)</option>
                <option>抵当証券</option>
                <option>学校債</option>
                <option>組合債</option>
                <option>信託の受益権</option>
                <option>手形</option>
                <option>小切手</option>
                <option>カタログギフト</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            金額(取得価額)
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.kingaku" :index="0" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            備考
        </div>
        <div class="right-area">

            <input type="text" v-model="goodBikou" disabled="true" class="name-input">


        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            証券名(株式なら銘柄)
        </div>
        <div class="right-area">
            <input type="text" v-model="shoukenName" class="name-input">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            保有数量(と単位)
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="number" v-model="shoukenNum" class="short-input">
                    <input type="text" v-model="shoukenUnit" class="left-space short-input"
                        :disabled="disabledUnitFree">
                    <select v-model="shoukenUnitSub" class="left-space" @change="onChangeUnitSub">
                        <option v-for="dto in unitSubList" :key="dto.value">{{ dto.text }} </option>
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
