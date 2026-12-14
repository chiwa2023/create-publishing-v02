<script setup lang="ts">
import { ref, watch, type Ref } from 'vue';
import { ShuushiDocV5KokkaiGiinShubestuConstants, ShuushiDocV5KoushokuKbn } from 'seijishikin-jp-normalize';
import type { SeijidantaiMasterEntityInterface } from '../../../../entity/seijidantaiMasterEntity';
import InputMultiplePeriod from '../../../establish/InputMultiplePeriod.vue';
import type { DatePeriodDtoInterface } from '../../../../dto/establish/datePeriodDto';
import getWareki from '../../../../utils/getWareki';

const props = defineProps<{
    editEntity: SeijidantaiMasterEntityInterface;
    isUseInput: boolean;
}>();

const BLANK: string = "";
const INIT_NUMBER: number = 0;
const INIT_BOOLEAN: boolean = false;

// 資金管理団体の現職候補者区分
const shikinKoushoku: Ref<string> = ref(BLANK);
// 資金管理団体の議員
const shikinShubetsu: Ref<string> = ref(BLANK);

// 国会議員現職候補者区分
const kokkaigiinKoushoku1: Ref<number> = ref(INIT_NUMBER);
const kokkaigiinKoushoku2: Ref<number> = ref(INIT_NUMBER);
const kokkaigiinKoushoku3: Ref<number> = ref(INIT_NUMBER);

// 国会議員議員区分
const kokkaigiinShubetsu1: Ref<number> = ref(INIT_NUMBER);
const kokkaigiinShubetsu2: Ref<number> = ref(INIT_NUMBER);
const kokkaigiinShubetsu3: Ref<number> = ref(INIT_NUMBER);

watch(
    () => props.editEntity,
    (source) => {
        if (!source) return;
        shikinKoushoku.value = source.koushokuGenKouho || BLANK;
        shikinShubetsu.value = source.koushokuName || BLANK;
        kokkaigiinKoushoku1.value = source.politician1GenshokuKouho || INIT_NUMBER;
        kokkaigiinShubetsu1.value = source.politician1GiinShubetsu || INIT_NUMBER;
        kokkaigiinKoushoku2.value = source.politician2GenshokuKouho || INIT_NUMBER;
        kokkaigiinShubetsu2.value = source.politician2GiinShubetsu || INIT_NUMBER;
        kokkaigiinKoushoku3.value = source.politician3GenshokuKouho || INIT_NUMBER;
        kokkaigiinShubetsu3.value = source.politician3GiinShubetsu || INIT_NUMBER;
    },
    { immediate: true, deep: true }
);

function onKoushokuKbn() {
    props.editEntity.koushokuGenKouho = shikinKoushoku.value;
}
function onGiinShubetsu() {
    props.editEntity.koushokuName = shikinShubetsu.value;
}

function onKoushokuKbn1() {
    props.editEntity.politician1GenshokuKouho = kokkaigiinKoushoku1.value;
    props.editEntity.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(kokkaigiinKoushoku1.value);
}
function onGiinShubetsu1() {
    props.editEntity.politician1GiinShubetsu = kokkaigiinShubetsu1.value;
    props.editEntity.politician1GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(kokkaigiinShubetsu1.value);
}

function onKoushokuKbn2() {
    props.editEntity.politician2GenshokuKouho = kokkaigiinKoushoku2.value;
    props.editEntity.politician2GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(kokkaigiinKoushoku2.value);
}
function onGiinShubetsu2() {
    props.editEntity.politician2GiinShubetsu = kokkaigiinShubetsu2.value;
    props.editEntity.politician2GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(kokkaigiinShubetsu2.value);
}

function onKoushokuKbn3() {
    props.editEntity.politician3GenshokuKouho = kokkaigiinKoushoku3.value;
    props.editEntity.politician3GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(kokkaigiinKoushoku3.value);
}
function onGiinShubetsu3() {
    props.editEntity.politician3GiinShubetsu = kokkaigiinShubetsu3.value;
    props.editEntity.politician3GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(kokkaigiinShubetsu3.value);
}

// 複数期間指定コンポーネント
const isVisibleDatePeriod: Ref<boolean> = ref(INIT_BOOLEAN);
const isPointShikinkanriDantai: Ref<boolean> = ref(INIT_BOOLEAN);

function recieveCancelDatePeriod() {
    isVisibleDatePeriod.value = false;
}

function recieveDateperiodInterface(listPeriod: DatePeriodDtoInterface[]) {
    if (listPeriod.length > 0) {
        if (isPointShikinkanriDantai.value) {
            props.editEntity.kanriDantaiPeriodStart = listPeriod[0].dateStart;
            props.editEntity.kanriDantaiPeriodEnd = listPeriod[0].dateEnd;

            let periodText: string = BLANK;
            for (let index = 1; index < listPeriod.length; index++) {
                const dto: DatePeriodDtoInterface = listPeriod[index];
                periodText = periodText + getWareki(dto.dateStart) + "～" + getWareki(dto.dateEnd) + "、";
            }
            if (BLANK !== periodText) {
                periodText = periodText.substring(0, periodText.length - 1);
            }
            props.editEntity.kanriDantaiPeriodRest = periodText;
        } else {
            props.editEntity.giinDantantaiTokureiPeriodStart = listPeriod[0].dateStart;
            props.editEntity.giinDantantaiTokureiPeriodEnd = listPeriod[0].dateEnd;

            let periodText: string = BLANK;
            for (let index = 1; index < listPeriod.length; index++) {
                const dto: DatePeriodDtoInterface = listPeriod[index];
                periodText = periodText + getWareki(dto.dateStart) + "～" + getWareki(dto.dateEnd) + "、";
            }
            if (BLANK !== periodText) {
                periodText = periodText.substring(0, periodText.length - 1);
            }
            props.editEntity.giinDantantaiTokureiPeriodRest = periodText;
        }
    }
    isVisibleDatePeriod.value = false;
}

function onShikinKanriDantaiPeriod() {
    isPointShikinkanriDantai.value = true;
    isVisibleDatePeriod.value = true;
}

function onKokkaiGiinDantaiPeriod() {
    isPointShikinkanriDantai.value = false;
    isVisibleDatePeriod.value = true;
}
</script>

<template>
    <!-- 資金管理団体詳細表示は該当するときだけ -->
    <div v-if="editEntity.umuShikinKanrenDantai">
        <h3>資金管理団体詳細</h3>

        <div class="one-line">
            <div class="left-area">
                議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.koushokuName" :disabled="isUseInput">
                <select v-model="shikinShubetsu" :disabled="isUseInput" @change="onGiinShubetsu" class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                    }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.koushokuGenKouho" disabled="true">
                <select v-model="shikinKoushoku" :disabled="isUseInput" @change="onKoushokuKbn" class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                    }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.shikinDaihyouName1" :disabled="isUseInput">
                <input type="text" v-model="editEntity.shikinDaihyouName2" :disabled="isUseInput" class="left-space">
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                資金管理団体の<br>指定の期間
            </div>
            <div class="right-area">
                <div class="form-group-vertical">
                    <div>
                        <input type="text" v-model="editEntity.kanriDantaiPeriodStart" disabled="true"><span
                            class="left-space">から</span><input type="text" v-model="editEntity.kanriDantaiPeriodEnd"
                            class="left-space" disabled="true"><span class="left-space">まで</span>
                        <button @click="onShikinKanriDantaiPeriod" class="left-space">編集</button>
                    </div>
                    <div>
                        その他の期間<br>
                        <textarea class="max-input" v-model="editEntity.kanriDantaiPeriodRest"
                            disabled="true"></textarea>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- 第19条の7詳細表示は該当するときだけ -->
    <div v-if="0 != editEntity.kokkaiGiinDantaiKbn">
        <h3>第19条の7項団体の詳細</h3>

        <div class="one-line">
            <div class="left-area">
                第19条の7項団体の<br>指定の期間
            </div>
            <div class="right-area">
                <div class="form-group-vertical">
                    <div>
                        <input type="text" v-model="editEntity.giinDantantaiTokureiPeriodStart" disabled="true"><span
                            class="left-space">から</span><input type="text"
                            v-model="editEntity.giinDantantaiTokureiPeriodEnd" class="left-space" disabled="true"><span
                            class="left-space">まで</span>
                        <button @click="onKokkaiGiinDantaiPeriod" class="left-space">編集</button>
                    </div>
                    <div>
                        その他の期間<br>
                        <textarea class="max-input" v-model="editEntity.giinDantantaiTokureiPeriodRest"
                            disabled="true"></textarea>
                    </div>
                </div>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1GiinShubetsuString" :disabled="isUseInput">
                <select v-model="kokkaigiinShubetsu1" :disabled="isUseInput" @change="onGiinShubetsu1"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                    }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1GenshokuKouhoString" disabled="true">
                <select v-model="kokkaigiinKoushoku1" :disabled="isUseInput" @change="onKoushokuKbn1"
                    class="left-space">
                    <option :value="-1"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                    }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1Name1" class="short-input" :disabled="isUseInput">
                <input type="text" v-model="editEntity.politician1Name2" class="short-input" :disabled="isUseInput">
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                二人目議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician2GiinShubetsuString" :disabled="isUseInput">
                <select v-model="kokkaigiinShubetsu2" :disabled="isUseInput" @change="onGiinShubetsu2"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                    }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                二人目現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician2GenshokuKouhoString" disabled="true">
                <select v-model="kokkaigiinKoushoku2" :disabled="isUseInput" @change="onKoushokuKbn2"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                    }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                二人目代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician2Name1" class="short-input" :disabled="isUseInput">
                <input type="text" v-model="editEntity.politician2Name2" class="short-input" :disabled="isUseInput">
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                三人目議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician3GiinShubetsuString" :disabled="isUseInput">
                <select v-model="kokkaigiinShubetsu3" :disabled="isUseInput" @change="onGiinShubetsu3"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                    }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                三人目現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician3GenshokuKouhoString" disabled="true">
                <select v-model="kokkaigiinKoushoku3" :disabled="isUseInput" @change="onKoushokuKbn3"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                    }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                三人目代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician3Name1" class="short-input" :disabled="isUseInput">
                <input type="text" v-model="editEntity.politician3Name2" class="short-input" :disabled="isUseInput">
            </div>
        </div>
    </div>


    <!-- 地方議会の議員本人または推薦している場合 -->
    <div v-if="0 == editEntity.kokkaiGiinDantaiKbn && BLANK !== editEntity.politician1Name1">
        <h3>地方議会の候補者または推薦</h3>

        <div class="one-line">
            <div class="left-area">
                一人目議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1GiinShubetsuString" :disabled="isUseInput">
                <select v-model="kokkaigiinShubetsu1" :disabled="isUseInput" @change="onGiinShubetsu1"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                    }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1GenshokuKouhoString" disabled="true">
                <select v-model="kokkaigiinKoushoku1" :disabled="isUseInput" @change="onKoushokuKbn1"
                    class="left-space">
                    <option :value="-1"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                    }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                    }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1Name1" class="short-input" :disabled="isUseInput">
                <input type="text" v-model="editEntity.politician1Name2" class="short-input" :disabled="isUseInput">
            </div>
        </div>
    </div>


    <!-- 複数期間指定コンポーネント -->
    <div v-if="isVisibleDatePeriod" class="overBackground"></div>
    <div v-if="isVisibleDatePeriod" class="overComponent">
        <InputMultiplePeriod @send-cancel-date-period="recieveCancelDatePeriod"
            @send-date-period-interface="recieveDateperiodInterface"></InputMultiplePeriod>
    </div>
</template>
<style scoped></style>
