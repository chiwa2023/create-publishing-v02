<script setup lang="ts">
import { computed, onMounted, ref, type ComputedRef, type Ref } from 'vue';
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity';
import { useRoute } from 'vue-router';
import { IdoutodokeDto, type IdoutodokeDtoInterface } from '../../dto/establish/idoutodokeDto';
import { ShuushiDocV5KatsudouKuikiConstants, ShuushiDocV5SeijiDantaiKbnConstants } from 'seijishikin-jp-normalize';
import getWareki from '../../utils/getWareki';
import getTodokedesaki from './getTodokedesaki';
import isSozeiTokubetsuSochi from './isSozeiTokubetsuSochi';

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

// 格納Dto
const idoutodokeDto: Ref<IdoutodokeDtoInterface> = ref(new IdoutodokeDto());

// 新旧Entity
const viewEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());
const oldEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

// queryを適用
const route = useRoute();
onMounted(() => {
    if (route.query.data) {
        try {
            const key = route.query.data as string;
            // セッションから取り出した文字列からオブジェクトに復元
            const dtoJSON: string | null = localStorage.getItem(key);
            if (null !== dtoJSON) {
                idoutodokeDto.value = JSON.parse(dtoJSON);
                oldEntity.value = idoutodokeDto.value.previousEntity;
                viewEntity.value = idoutodokeDto.value.editEntity;
                localStorage.removeItem(key);
                otherChangeContent.value = createOtherContent();
            }

        } catch (e) {
            console.error('データのパースに失敗しました', e);
        }
    }
});

// 届け先選挙管理委員会
const todokedesaki: ComputedRef<string> = computed(() => {
    return getTodokedesaki(viewEntity.value.katsudouKuikiKbn, viewEntity.value.submissionPrefName);
});


// 団体名変更フラグ
const isNameChange: ComputedRef<boolean> = computed(() => {
    if (oldEntity.value.dantaiName01 === viewEntity.value.dantaiName01 && oldEntity.value.dantaiNameKana === viewEntity.value.dantaiNameKana) {
        return false;
    } else {
        return true;
    }
});

// 団体住所変更フラグ
const isAddressChange: ComputedRef<boolean> = computed(() => {
    if (
        oldEntity.value.jimushoPostalcode1 === viewEntity.value.jimushoPostalcode1
        && oldEntity.value.jimushoPostalcode2 === viewEntity.value.jimushoPostalcode2
        && oldEntity.value.jimushoPhon1 === viewEntity.value.jimushoPhon1
        && oldEntity.value.jimushoPhon2 === viewEntity.value.jimushoPhon2
        && oldEntity.value.jimushoPhon3 === viewEntity.value.jimushoPhon3
        && oldEntity.value.jimushoJusho === viewEntity.value.jimushoJusho
        && oldEntity.value.jimushoJushoTatemono === viewEntity.value.jimushoJushoTatemono
    ) {
        return false;
    } else {
        return true;
    }
});

// 活動区域変更フラグ
const isKatsudouKuikiChange: ComputedRef<boolean> = computed(() => {
    if (oldEntity.value.katsudouKuikiKbn === viewEntity.value.katsudouKuikiKbn) {
        return false;
    } else {
        return true;
    }
});

// 代表者変更フラグ
const isDaihyoushaChange: ComputedRef<boolean> = computed(() => {
    if (
        oldEntity.value.daihyoushaPostalcode === viewEntity.value.daihyoushaPostalcode
        && oldEntity.value.daihyoushaTelephon === viewEntity.value.daihyoushaTelephon
        && oldEntity.value.daihyoushaJuusho === viewEntity.value.daihyoushaJuusho
        && oldEntity.value.daihyoushaJuushoTatemono === viewEntity.value.daihyoushaJuushoTatemono
        && oldEntity.value.daihyoushaNameLast === viewEntity.value.daihyoushaNameLast
        && oldEntity.value.daihyoushaNameFirst === viewEntity.value.daihyoushaNameFirst
        && oldEntity.value.daihyoushaSeinengappiValueString === viewEntity.value.daihyoushaSeinengappiValueString
    ) {
        return false;
    } else {
        return true;
    }
});

// 会計責任者変更フラグ
const isKaikeisekininshaChange: ComputedRef<boolean> = computed(() => {
    if (
        oldEntity.value.kaikeiSekinnshaPostalcode === viewEntity.value.kaikeiSekinnshaPostalcode
        && oldEntity.value.kaikeiSekinnshaTelephon === viewEntity.value.kaikeiSekinnshaTelephon
        && oldEntity.value.kaikeiSekinnshaJuusho === viewEntity.value.kaikeiSekinnshaJuusho
        && oldEntity.value.kaikeiSekinnshaJuushoTatemono === viewEntity.value.kaikeiSekinnshaJuushoTatemono
        && oldEntity.value.kaikeiSekinnshaNameLast === viewEntity.value.kaikeiSekinnshaNameLast
        && oldEntity.value.kaikeiSekinnshaNameFirst === viewEntity.value.kaikeiSekinnshaNameFirst
        && oldEntity.value.kaikeiSekinnshaSeinengappiValueString === viewEntity.value.kaikeiSekinnshaSeinengappiValueString
    ) {
        return false;
    } else {
        return true;
    }
});

// 事務担当者1変更フラグ
const isJimuTantousha1Change: ComputedRef<boolean> = computed(() => {
    if (
        oldEntity.value.jimuTantousha1Postalcode === viewEntity.value.jimuTantousha1Postalcode
        && oldEntity.value.jimuTantousha1Telephon === viewEntity.value.jimuTantousha1Telephon
        && oldEntity.value.jimuTantousha1Juusho === viewEntity.value.jimuTantousha1Juusho
        && oldEntity.value.jimuTantousha1JuushoTatemono === viewEntity.value.jimuTantousha1JuushoTatemono
        && oldEntity.value.jimuTantousha1NameLast === viewEntity.value.jimuTantousha1NameLast
        && oldEntity.value.jimuTantousha1NameFirst === viewEntity.value.jimuTantousha1NameFirst
        && oldEntity.value.jimuTantousha1SeinengappiValueString === viewEntity.value.jimuTantousha1SeinengappiValueString
    ) {
        return false;
    } else {
        return true;
    }
});

// 事務担当者1変更フラグ
const isDantaiKbnChange: ComputedRef<boolean> = computed(() => {

    // 団体区分同士が異なる場合は必ず表示
    if (oldEntity.value.dantaiKbn !== viewEntity.value.dantaiKbn) {
        return true;
    }

    // 公職に違いがある時も表示
    return BLANK !== giinSet.value;
});

const giinSet: ComputedRef<string> = computed(() => {
    let body = BLANK;

    // 一人目
    if (!(
        oldEntity.value.politician1Name1 === viewEntity.value.politician1Name1
        && oldEntity.value.politician1Name2 === viewEntity.value.politician1Name2
        && oldEntity.value.politician1GiinShubetsuString === viewEntity.value.politician1GiinShubetsuString
        && oldEntity.value.politician1GenshokuKouhoString === viewEntity.value.politician1GenshokuKouhoString
    )) {
        body = createDantaiGiinBody(viewEntity.value.politician1Name1, viewEntity.value.politician1Name2,
            viewEntity.value.politician1GiinShubetsuString, viewEntity.value.politician1GenshokuKouhoString)
    }

    // 二人目
    if (!(
        oldEntity.value.politician2Name1 === viewEntity.value.politician2Name1
        && oldEntity.value.politician2Name2 === viewEntity.value.politician2Name2
        && oldEntity.value.politician2GiinShubetsuString === viewEntity.value.politician2GiinShubetsuString
        && oldEntity.value.politician2GenshokuKouhoString === viewEntity.value.politician2GenshokuKouhoString
    )) {
        if (BLANK !== body) {
            body = body + "／";
        }
        body = body + createDantaiGiinBody(viewEntity.value.politician2Name1, viewEntity.value.politician2Name2,
            viewEntity.value.politician2GiinShubetsuString, viewEntity.value.politician2GenshokuKouhoString)
    }

    // 三人目
    if (!(
        oldEntity.value.politician3Name1 === viewEntity.value.politician3Name1
        && oldEntity.value.politician3Name2 === viewEntity.value.politician3Name2
        && oldEntity.value.politician3GiinShubetsuString === viewEntity.value.politician3GiinShubetsuString
        && oldEntity.value.politician3GenshokuKouhoString === viewEntity.value.politician3GenshokuKouhoString
    )) {
        if (BLANK !== body) {
            body = body + "／";
        }
        body = body + createDantaiGiinBody(viewEntity.value.politician3Name1, viewEntity.value.politician3Name2,
            viewEntity.value.politician3GiinShubetsuString, viewEntity.value.politician3GenshokuKouhoString)
    }

    return body;
});
function createDantaiGiinBody(name1: string, name2: string, shubetsu: string, kouho: string): string {
    if ((BLANK === name1 || null === name1 || undefined === name1)
        && (BLANK === name2 || null === name2 || undefined === name2)) {
        return "指定なし";
    }
    return name1 + name2 + "(" + shubetsu + "・" + kouho + ")";
}

// 規約変更フラグ
const isKiyakuChange: ComputedRef<boolean> = computed(() => {

    if (
        oldEntity.value.dantaiPurpose === viewEntity.value.dantaiPurpose
        && oldEntity.value.businessTextKiyaku === viewEntity.value.businessTextKiyaku
        && oldEntity.value.irregularPosts === viewEntity.value.irregularPosts
        && oldEntity.value.paymentCycleKbn === viewEntity.value.paymentCycleKbn
        && oldEntity.value.membershipFee === viewEntity.value.membershipFee
        && oldEntity.value.addArticleContent === viewEntity.value.addArticleContent
    ) {
        return false;
    } else {
        return true;
    }
});


// 課税措置の有無が変更
const kazeiNashiToAri: ComputedRef<boolean> = computed(() => {
    return !sozeiTokubetsuSochiOld.value && sozeiTokubetsuSochiView.value;
});

const kazeiAriToNashi: ComputedRef<boolean> = computed(() => {
    return sozeiTokubetsuSochiOld.value && !sozeiTokubetsuSochiView.value;
});

const sozeiTokubetsuSochiView: ComputedRef<boolean> = computed(() => {
    return isSozeiTokubetsuSochi(viewEntity.value.dantaiKbn, viewEntity.value.politician1Name1);
});

const sozeiTokubetsuSochiOld: ComputedRef<boolean> = computed(() => {
    return isSozeiTokubetsuSochi(oldEntity.value.dantaiKbn, oldEntity.value.politician1Name1);
});

// 推薦書の内容が変更
const isSuisenshoChange: ComputedRef<boolean> = computed(() => {
    return BLANK !== giinSet.value;
});

// 支部を持つようになった(なくす方は未追跡)
const isHasShibu: ComputedRef<boolean> = computed(() => {
    return !oldEntity.value.umuHaveShibu && viewEntity.value.umuHaveShibu;
});

const otherChangeContent: Ref<string> = ref(BLANK);
const isOtherChange: ComputedRef<boolean> = computed(() => BLANK !== otherChangeContent.value);
function createOtherContent(): string {
    let body = BLANK;
    if (oldEntity.value.umuShikinKanrenDantai !== viewEntity.value.umuShikinKanrenDantai) {
        body = body + "資金管理団体の有無";
    }

    if (
        !(
            oldEntity.value.shikinDaihyouName1 === viewEntity.value.shikinDaihyouName1
            && oldEntity.value.shikinDaihyouName2 === viewEntity.value.shikinDaihyouName2
            && oldEntity.value.koushokuName === viewEntity.value.koushokuName
            && oldEntity.value.koushokuGenKouho === viewEntity.value.koushokuGenKouho
            && oldEntity.value.shikinPrefCode === viewEntity.value.shikinPrefCode
            && oldEntity.value.shikinLocalGovCode === viewEntity.value.shikinLocalGovCode
        )
    ) {
        if (BLANK !== body) {
            body = body + "／";
        }
        body = body + "資金管理団体の対象者";
    }

    // MEMO
    // 現状では資金管理団体だけが該当する
    // 団体名・団体住所→専用欄が存在する
    // 代表者・会計責任者・会計責任者代行→専用欄が存在する
    // 規約関係→フラグが存在する
    // 団体区分→専用欄とフラグが存在する
    // 19条関連→専用とフラグ(課税の優遇措置)が存在する
    // ※提出先選挙管理委員会については追跡しているか(前選挙管理委員会に転籍を確認する)が不明のため保留
    // その場合は資金管理団体の対象者から分離する

    return body;
}


// 届出の根拠
const submitBasis: ComputedRef<String> = computed(() => {
    if (isKiyakuChange.value) {
        // 規約が変更された場合は2項に基づく
        return "政治資金規正法第６条第２項の規定により提出した綱領等の内容";
    } else {
        // その他の政治団体属性の変更は1項に基づく
        return "政治資金規正法第６条第１項の規定により届け出た事項";
    }
});
</script>
<template>

    <div class="paper">
        <div class="one-line" style="text-align: center;">
            <span style="margin-left: auto;margin-right: auto;font-size: x-large;">
                届出事項等の異動届
            </span>
        </div>

        <!-- 設立年月日和暦 -->
        <div style="text-align: right;">
            <div> {{ viewEntity.petitionDate }}</div>
        </div>

        <div style="text-align: left;">
            <div>{{ todokedesaki }} 　殿</div>
        </div>

        <div style="text-align: right;">
            <div>
                <span>政治団体の名称</span><span class="left-space">{{ viewEntity.dantaiName01 }}</span><br>
                <span>事務所の所在地</span><span class="left-space">{{ viewEntity.jimushoJusho }}　{{
                    viewEntity.jimushoJushoTatemono }}</span><br>
                <span> 代表者の氏名</span><span class="left-space">{{ viewEntity.daihyoushaNameLast }}　{{
                    viewEntity.daihyoushaNameFirst }}</span><br>
            </div>
        </div>

        <div style="text-align: left;">
            <div> {{ submitBasis }} に異動があったので、同法第７条の規定により、下記のとおり届け出ます。</div>
        </div>

        <div style="text-align: center;">
            <div>記</div>
        </div>

        <div style="text-align: center;">
            <table style="width: 100%;">
                <tbody>
                    <tr>
                        <th>異動事項</th>
                        <th colspan="4">異動内容</th>
                        <th>異動年月日</th>
                    </tr>
                    <!-- 団体名称 -->
                    <tr>
                        <td>ふりがな</td>
                        <td rowspan="2">新</td>
                        <td colspan="3"><span v-if="isNameChange"> {{ viewEntity.dantaiNameKana }}</span></td>
                        <td rowspan="2"><span v-if="isNameChange">{{ getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td rowspan="2">政治団体の名称</td>
                        <td colspan="3"><span v-if="isNameChange">{{ viewEntity.dantaiName01 }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td colspan="3"><span v-if="isNameChange"> {{ oldEntity.dantaiName01 }}</span></td>
                        <td>&nbsp;</td>
                    </tr>

                    <!-- 団体住所 -->
                    <tr>
                        <td rowspan="2">主たる事務所の所在地</td>
                        <td>新</td>
                        <td colspan="3"><span v-if="isAddressChange">
                                (郵便番号){{ viewEntity.jimushoPostalcode1 }} - {{ viewEntity.jimushoPostalcode2 }}<br>
                                {{ viewEntity.jimushoJusho }} {{ viewEntity.jimuTantousha1JuushoTatemono }}<br>
                                (電話番号){{ viewEntity.jimushoPhon1 }} - {{ viewEntity.jimushoPhon2 }}-{{
                                    viewEntity.jimushoPhon3 }}
                            </span>
                        </td>
                        <td><span v-if="isAddressChange">{{ getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td colspan="3">
                            <span v-if="isAddressChange">
                                (郵便番号){{ oldEntity.jimushoPostalcode1 }} - {{ oldEntity.jimushoPostalcode2 }}<br>
                                {{ oldEntity.jimushoJusho }} {{ oldEntity.jimuTantousha1JuushoTatemono }}<br>
                                (電話番号){{ oldEntity.jimushoPhon1 }} - {{ oldEntity.jimushoPhon2 }}-{{
                                    oldEntity.jimushoPhon3 }}
                            </span>
                        </td>
                        <td>&nbsp;</td>
                    </tr>

                    <!-- 活動区域 -->
                    <tr>
                        <td rowspan="2">主たる活動地域</td>
                        <td>新</td>
                        <td colspan="3">
                            <span v-if="isKatsudouKuikiChange">
                                {{ ShuushiDocV5KatsudouKuikiConstants.getLabel(viewEntity.katsudouKuikiKbn) }}

                            </span>
                        </td>
                        <td><span v-if="isKatsudouKuikiChange">{{ getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td colspan="3">
                            <span v-if="isKatsudouKuikiChange">
                                {{ ShuushiDocV5KatsudouKuikiConstants.getLabel(oldEntity.katsudouKuikiKbn) }}
                            </span>
                        </td>
                        <td>&nbsp;</td>
                    </tr>

                    <!-- 代表者 -->
                    <tr>
                        <td>ふりがな</td>
                        <td rowspan="2">新</td>
                        <td><span v-if="isDaihyoushaChange"> {{ viewEntity.daihyoushaNameLastKana }} {{
                            viewEntity.daihyoushaNameFirstKana
                                }}</span></td>
                        <td rowspan="2"><span v-if="isDaihyoushaChange">
                                (郵便番号){{ viewEntity.daihyoushaPostalcode }}<br>
                                {{ viewEntity.daihyoushaJuusho }} {{ viewEntity.daihyoushaJuushoTatemono }}<br>
                                (電話番号){{ viewEntity.daihyoushaTelephon }}
                            </span>
                        </td>
                        <td rowspan="2">
                            <span v-if="isDaihyoushaChange">
                                {{ viewEntity.daihyoushaSeinengappi }}
                            </span>
                        </td>
                        <td rowspan="2"><span v-if="isDaihyoushaChange">{{ getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td rowspan="2">代表者</td>
                        <td><span v-if="isDaihyoushaChange">{{ viewEntity.daihyoushaNameLast }} {{
                            viewEntity.daihyoushaNameFirst
                                }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td><span v-if="isDaihyoushaChange">{{ oldEntity.daihyoushaNameLast }} {{
                            oldEntity.daihyoushaNameFirst
                                }}</span></td>
                        <td>
                            <span v-if="isDaihyoushaChange">
                                {{ oldEntity.daihyoushaJuusho }} {{ oldEntity.daihyoushaJuushoTatemono }}
                            </span>
                        </td>
                        <td>&nbsp;</td>
                        <td>&nbsp;</td>
                    </tr>

                    <!-- 会計責任者 -->
                    <tr>
                        <td>ふりがな</td>
                        <td rowspan="2">新</td>
                        <td><span v-if="isKaikeisekininshaChange"> {{ viewEntity.kaikeiSekinnshaNameLastKana }} {{
                            viewEntity.kaikeiSekinnshaNameFirstKana
                                }}</span></td>
                        <td rowspan="2"><span v-if="isKaikeisekininshaChange">
                                (郵便番号){{ viewEntity.kaikeiSekinnshaPostalcode }}<br>
                                {{ viewEntity.kaikeiSekinnshaJuusho }} {{ viewEntity.kaikeiSekinnshaJuushoTatemono
                                }}<br>
                                (電話番号){{ viewEntity.kaikeiSekinnshaTelephon }}
                            </span>
                        </td>
                        <td rowspan="2">
                            <span v-if="isKaikeisekininshaChange">
                                {{ viewEntity.kaikeiSekinnshaSeinengappi }}
                            </span>
                        </td>
                        <td rowspan="2"><span v-if="isKaikeisekininshaChange">{{
                            getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td rowspan="2">会計責任者</td>
                        <td><span v-if="isKaikeisekininshaChange">{{ viewEntity.kaikeiSekinnshaNameLast }} {{
                            viewEntity.kaikeiSekinnshaNameFirst
                                }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td><span v-if="isKaikeisekininshaChange">{{ oldEntity.kaikeiSekinnshaNameLast }} {{
                            oldEntity.kaikeiSekinnshaNameFirst
                                }}</span></td>
                        <td>
                            <span v-if="isKaikeisekininshaChange">
                                {{ oldEntity.kaikeiSekinnshaJuusho }} {{ oldEntity.kaikeiSekinnshaJuushoTatemono }}
                            </span>
                        </td>
                        <td>&nbsp;</td>
                        <td>&nbsp;</td>
                    </tr>

                    <!-- 会計責任者の職務代行者 -->
                    <tr>
                        <td>ふりがな</td>
                        <td rowspan="2">新</td>
                        <td><span v-if="isJimuTantousha1Change"> {{ viewEntity.jimuTantousha1NameLastKana }} {{
                            viewEntity.jimuTantousha1NameFirstKana
                                }}</span></td>
                        <td rowspan="2"><span v-if="isJimuTantousha1Change">
                                (郵便番号){{ viewEntity.jimuTantousha1Postalcode }}<br>
                                {{ viewEntity.jimuTantousha1Juusho }} {{ viewEntity.jimuTantousha1JuushoTatemono }}<br>
                                (電話番号){{ viewEntity.jimuTantousha1Telephon }}
                            </span>
                        </td>
                        <td rowspan="2">
                            <span v-if="isJimuTantousha1Change">
                                {{ viewEntity.jimuTantousha1Seinengappi }}
                            </span>
                        </td>
                        <td rowspan="2"><span v-if="isJimuTantousha1Change">{{
                            getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td rowspan="2">会計責任者の職務代行者</td>
                        <td><span v-if="isJimuTantousha1Change">{{ viewEntity.jimuTantousha1NameLast }} {{
                            viewEntity.jimuTantousha1NameFirst
                                }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td><span v-if="isJimuTantousha1Change">{{ oldEntity.jimuTantousha1NameLast }} {{
                            oldEntity.jimuTantousha1NameFirst
                                }}</span></td>
                        <td>
                            <span v-if="isJimuTantousha1Change">
                                {{ oldEntity.jimuTantousha1Juusho }} {{ oldEntity.jimuTantousha1JuushoTatemono }}
                            </span>
                        </td>
                        <td>&nbsp;</td>
                        <td>&nbsp;</td>
                    </tr>

                    <!-- その他の変更 -->
                    <tr>
                        <td>その他</td>
                        <td colspan="4">
                            <input type="checkbox" v-model="isKiyakuChange" disabled="true">規約の異動
                            <input type="checkbox" v-model="isSuisenshoChange" class="left-space"
                                disabled="true">被推薦書の内容(変更内容は下記団体区分詳細を参照)<br>
                            <input type="checkbox" v-model="kazeiNashiToAri" disabled="true">課税上の優遇措置の異動（無から有へ）
                            <input type="checkbox" v-model="kazeiAriToNashi" class="left-space"
                                disabled="true">課税上の優遇措置の異動（有から無へ）<br>
                            <input type="checkbox" v-model="isHasShibu" disabled="true">支部の有無の異動（無から有へ）<br>
                            <input type="checkbox" v-model="isOtherChange" disabled="true">その他<br>
                            <textarea class="name-input" v-model="otherChangeContent" disabled="true"></textarea>
                        </td>
                        <td><span>{{ getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>

                    <!-- 政治団体区分 -->
                    <tr>
                        <td rowspan="2">政治団体の区分</td>
                        <td>新</td>
                        <td colspan="3">
                            <span v-if="isDantaiKbnChange">
                                団体区分：{{ ShuushiDocV5SeijiDantaiKbnConstants.getLabel(viewEntity.dantaiKbn) }}<br>
                                {{ giinSet }}
                            </span v-if="isDantaiKbnChange">
                        </td>
                        <td><span>{{ getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td colspan="3">
                            <span v-if="isDantaiKbnChange">
                                団体区分：{{ ShuushiDocV5SeijiDantaiKbnConstants.getLabel(oldEntity.dantaiKbn) }}<br>
                            </span>
                        </td>
                        <td>&nbsp;</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>


</template>
<style scoped>
@import "./paper_a4.css";
</style>
