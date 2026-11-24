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

const riyoukenType: Ref<string> = ref(BLANK);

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
    viewDto.value.allSheetKbn071811Dto.sheet071811FacilityUsageRightsAmongAssetsDto.list.push(dto);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_1811,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}

function onCopyRiyoukenType() {
    editEntity.value.tekiyou = riyoukenType.value;
}
</script>
<template>

    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.ESTATE_TEXT }} {{
        ShuushiDocV5YoushikiEdaShisanConstants.SHISETSU_RIYOU_TEXT }}</h3><br>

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
            <select v-model="riyoukenType" class="left-space" @change="onCopyRiyoukenType">
                <option>ゴルフ会員権</option>
                <option>リゾートクラブの会員権</option>
                <option>スポーツクラブの会員権</option>
                <option>競馬場の馬主</option>
                <option>劇場年間ボックス席</option>
                <option>スタジアム年間ボックス席</option>
                <option>会員制医療ドックの利用権</option>
                <option>ウェルネス施設の利用権</option>
                <option>マリーナ・クルーザー利用権</option>
                <option>ヘリコプター共同利用権</option>
                <option>プライベートジェット共同利用権</option>
                <option>高級会員制レストラン・クラブ入会権</option>
                <option>高級オフィス長期利用権</option>
            </select>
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
            備考
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.bikou" class="name-input" placeholder="施設名称">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            &nbsp;
        </div>
        <div class="right-area">
            ※利用権のうち100万円を超える件のみ
        </div>
    </div>

    <div class="footer">
        <button class="footer-button" @click="onPreview">紙形式でプレビュー</button>
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
