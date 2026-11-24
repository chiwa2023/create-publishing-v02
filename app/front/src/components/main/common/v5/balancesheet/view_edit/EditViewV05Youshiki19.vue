<script setup lang="ts">
import { useRouter } from 'vue-router';
import { BalancesheetRealEstateV05BaseEntity, type BalancesheetRealEstateV05BaseEntityInterface } from '../../../../entity/balancesheetRealEstateV05BaseEntity';
import { computed, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import KingakuView from '../../../kingaku/KingakuView.vue';
import { AllSheet0719RealEstateDto, Row071900RealEstateUseDto, Sheet071900RealEstateDto, ShuushiDocV5YoushikiEdaShisanConstants, ShuushiDocV5YoushikiKbnConstants, type AllSheet0719RealEstateDtoInterface, type Row071900RealEstateUseDtoInterface, type Sheet071900RealEstateDtoInterface } from 'seijishikin-jp-normalize';
import RoutePathConstants from '../../../../../../routePathConstants.ts';

//props,emit
const props = defineProps<{ entity: BalancesheetRealEstateV05BaseEntityInterface, index: number }>();
const emits = defineEmits(["sendCancelRealEstateEdit", "sendSaveRealEstateEdit"]);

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

const editEntity: Ref<BalancesheetRealEstateV05BaseEntityInterface> = ref(new BalancesheetRealEstateV05BaseEntity());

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
            if (BLANK !== editEntity.value.shiyouMenseki) {
                const bikouString: string[] = editEntity.value.shiyouMenseki.split(SPLITER);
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

function recieveKingaku(kingaku: number) {
    editEntity.value.kingaku = kingaku;
}

function onCancel() {
    emits('sendCancelRealEstateEdit');
}

function onSave() {
    editEntity.value.shiyouMenseki = goodBikou.value;
    emits('sendSaveRealEstateEdit', editEntity.value, props.index);
}

const router = useRouter();
function onPreview() {

    const viewDto: Ref<AllSheet0719RealEstateDtoInterface> = ref(new AllSheet0719RealEstateDto());
    const dto: Row071900RealEstateUseDtoInterface = new Row071900RealEstateUseDto();
    dto.ichirenNo = 1;
    dto.tekiyou = editEntity.value.tekiyou;
    dto.youto = editEntity.value.youto;
    dto.kankeiShiyousha = editEntity.value.kankeiShiyousha;
    dto.shiyouYouto = editEntity.value.shiyouYouto;
    dto.shiyouMenseki = goodBikou.value;
    dto.shiyouKakaku = editEntity.value.kingaku;
    const sheet: Ref<Sheet071900RealEstateDtoInterface> = ref(new Sheet071900RealEstateDto());
    sheet.value.list.push(dto);
    sheet.value.kbnRealEstitate = convertKbn(editEntity.value.youshikiEdaKbn);
    viewDto.value.listSheet0719.push(sheet.value);

    const objectString: string = JSON.stringify(viewDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_19,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}

function convertKbn(kbn: string): number {
    switch (kbn) {
        case ShuushiDocV5YoushikiEdaShisanConstants.TOCHI:
            return 1;
        case ShuushiDocV5YoushikiEdaShisanConstants.TATEMONO:
            return 2;
        case ShuushiDocV5YoushikiEdaShisanConstants.SHAKUNYUUKIN:
            return 3;
    }
    return 0;
}

const selectYouto: Ref<string> = ref(BLANK);
const disableDetail: Ref<boolean> = ref(false);
function onChangeYouto() {
    editEntity.value.youto = selectYouto.value;
    if ("事務所" === selectYouto.value) {
        editEntity.value.kankeiShiyousha = BLANK;
        editEntity.value.shiyouMenseki = BLANK;
        editEntity.value.kingaku = 0;
        disableDetail.value = true;
    } else {
        disableDetail.value = false;
    }
}
const selectKankei: Ref<string> = ref(BLANK);
function onChangeKankei() {
    editEntity.value.kankeiShiyousha = selectKankei.value;
}
const selectMokuteki: Ref<string> = ref(BLANK);
function onChangeMokuteki() {
    editEntity.value.shiyouYouto = selectMokuteki.value;

}
</script>
<template>
    <h3>政治資金収支報告書編集 {{ ShuushiDocV5YoushikiKbnConstants.REALESTATE_TEXT }} </h3><br>

    <div class="one-line">
        <div class="left-area">
            区分
        </div>
        <div class="right-area">
            {{ ShuushiDocV5YoushikiEdaShisanConstants.getLabel(editEntity.youshikiEdaKbn) }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            摘要
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.tekiyou" class="name-input" placeholder="所在地を入力">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            用途
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.youto">
            <select v-model="selectYouto" class="left-space" @change="onChangeYouto">
                <option value="事務所">事務所</option>
                <option value="貸与">貸与</option>
                <option value="無償供与">無償供与</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            使用者と団体<br>
            団体代表者の関係
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.kankeiShiyousha" :disabled="disableDetail">
            <select v-model="selectKankei" class="left-space" :disabled="disableDetail" @change="onChangeKankei">
                <option value="当団体の職員">当団体の職員</option>
                <option value="当団体の代表者の秘書">当団体の代表者の秘書</option>
                <option value="当団体の職員以外の個人">当団体の職員以外の個人</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            使用者ごとの用途
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.shiyouYouto" :disabled="disableDetail">
            <select v-model="selectMokuteki" class="left-space" :disabled="disableDetail" @change="onChangeMokuteki">
                <option value="住居">住居</option>
                <option value="事務所以外の駐車場">事務所以外の駐車場</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            使用者ごとの面積
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="text" v-model="goodBikou" disabled="true">
                </div>
                <div>
                    <input type="number" v-model="areaNum" :disabled="disableDetail">
                    <select v-model="areaUnit" class="left-space" :disabled="disableDetail">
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

    <div class="one-line">
        <div class="left-area">
            使用者ごとの金額
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.kingaku" :index="0" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            &nbsp;
        </div>
        <div class="right-area">
            ※用途が事務所の場合は明細の入力は必要ありません(金額も0円)
        </div>
    </div>

    <div class="footer">
        <button class="footer-button" @click="onPreview">紙形式でプレビュー</button>
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
