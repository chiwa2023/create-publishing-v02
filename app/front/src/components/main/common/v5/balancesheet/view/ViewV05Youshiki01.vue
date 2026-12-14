<script setup lang="ts">
import { Sheet070100CoverOrganizationDto, ShuushiDocV5KatsudouKuikiConstants, ShuushiDocV5SeijiDantaiKbnConstants, ShuushiDocV5ShikinKanridantaiUmuConstants, type Sheet070100CoverOrganizationDtoInterface } from 'seijishikin-jp-normalize';
import { computed, onMounted, ref, type ComputedRef, type Ref } from 'vue';
import { useRoute } from 'vue-router';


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


// 編集Dto
const route = useRoute();
const viewDto: Ref<Sheet070100CoverOrganizationDtoInterface> = ref(new Sheet070100CoverOrganizationDto());

// queryを適用
onMounted(() => {
    if (route.query.data) {
        try {
            // 文字列からオブジェクトに復元
            viewDto.value = JSON.parse(route.query.data as string);
        } catch (e) {
            console.error('データのパースに失敗しました', e);
        }
    }
});

//国会議員団体用 
const isKokkaiGiinDantai1Kou: ComputedRef<boolean> =
    computed(() => 1 == viewDto.value.kokkaiGiinDantaiKbn || 3 == viewDto.value.kokkaiGiinDantaiKbn);
const isKokkaiGiinDantai2Kou: ComputedRef<boolean> =
    computed(() => 2 == viewDto.value.kokkaiGiinDantaiKbn || 3 == viewDto.value.kokkaiGiinDantaiKbn);

// onMounted(() => {

// // 団体区分は
// switch (viewDto.value.kokkaiGiinDantaiKbn) {
//     // 0とその他は何もしない
//     case 1:
//         isKokkaiGiinDantai1Kou.value = true;
//         break;
//     case 2:
//         isKokkaiGiinDantai2Kou.value = true;
//         break;
//     case 3:
//         isKokkaiGiinDantai1Kou.value = true;
//         isKokkaiGiinDantai2Kou.value = true;
//         break;
// }
// });

// const kokkaiGiinDantaiKbn: ComputedRef<number> = computed(() => {
//     let value = 0;
//     if (isKokkaiGiinDantai1Kou.value) {
//         value += 1;
//     }
//     if (isKokkaiGiinDantai2Kou.value) {
//         value += 2;
//     }
//     return value;
// });

const shikinKoushokuShurui: ComputedRef<string> = computed(() => {
    if (BLANK === viewDto.value.koushokuName) {

        return BLANK;
    } else {

        return viewDto.value.koushokuName + "・" + viewDto.value.koushokuGenKouho;
    }

});

</script>
<template>

    <div style="width: 270mm;  box-sizing: border-box;  margin: 10mm auto;">

        <div class="a" style="text-align: center;margin-left: auto;margin-right: auto;">
            <h3>収支報告書</h3>
        </div>

        <div style="display: flex;" class="a">

            <div style="width: 45%;" class="a">

                <div class="one-line">
                    <div class="left-area">
                        (ふりがな)
                    </div>
                    <div class="right-area">
                        {{ viewDto.dantaiNameKana }}
                    </div>
                </div>

                <div class="one-line">
                    <div class="left-area">
                        1.政治団体名称
                    </div>
                    <div class="right-area">
                        {{ viewDto.dantaiName01 }}
                    </div>
                </div>

                <div class="one-line">
                    <div class="left-area">
                        2.主たる事務所の所在地
                    </div>
                    <div class="right-area">
                        {{ viewDto.jimushoJusho }}<br>{{ viewDto.jimushoJushoTatemono }}
                    </div>
                </div>

                <div class="one-line">
                    <div class="left-area">
                        3.代表者の氏名
                    </div>
                    <div class="right-area">
                        {{ viewDto.daihyoushaNameLast }} <span class="left-space">{{ viewDto.daihyoushaNameFirst
                            }}</span>
                    </div>
                </div>

                <div class="one-line">
                    <div class="left-area">
                        4.会計責任者の氏名
                    </div>
                    <div class="right-area">
                        {{ viewDto.kaikeiSekinnshaNameLast }} <span class="left-space">{{
                            viewDto.kaikeiSekinnshaNameFirst
                            }}</span>
                    </div>
                </div>

                <div class="one-line">
                    <div class="left-area">
                        事務担当者の氏名
                    </div>
                    <div class="right-area">
                        &nbsp;
                    </div>
                </div>

                <div class="one-line">
                    <div style="margin-left: 15%;width: 75%;">
                        <div class="a">
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            {{ viewDto.jimuTantousha1NameLast }} <span class="left-space">{{
                                viewDto.jimuTantousha1NameFirst
                                }}</span><br>
                            (電話){{ viewDto.jimuTantousha1Tel }}
                        </div>

                        <div class="a">
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            {{ viewDto.jimuTantousha2NameLast }} <span class="left-space">{{
                                viewDto.jimuTantousha2NameFirst
                                }}</span><br>
                            (電話){{ viewDto.jimuTantousha2Tel }}
                        </div>

                        <div class="a">
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            {{ viewDto.jimuTantousha3NameLast }} <span class="left-space">{{
                                viewDto.jimuTantousha3NameFirst
                                }}</span><br>
                            (電話){{ viewDto.jimuTantousha3Tel }}
                        </div>

                    </div>
                </div>
            </div>

            <div style="width: 45%;" class="a">
                <table>
                    <tbody>
                        <tr>
                            <td colspan="2">政治団体の区分</td>
                        </tr>
                        <tr>
                            <td>
                                <input type="radio" v-model="viewDto.dantaiKbn"
                                    :value="ShuushiDocV5SeijiDantaiKbnConstants.SEITOU" disabled="true">{{
                                        ShuushiDocV5SeijiDantaiKbnConstants.SEITOU_TEXT }}<br>
                                <input type="radio" v-model="viewDto.dantaiKbn"
                                    :value="ShuushiDocV5SeijiDantaiKbnConstants.SEITOU_SHIBU" disabled="true">{{
                                        ShuushiDocV5SeijiDantaiKbnConstants.SEITOU_SHIBU_TEXT }}<br>
                                <input type="radio" v-model="viewDto.dantaiKbn"
                                    :value="ShuushiDocV5SeijiDantaiKbnConstants.SHIKIN_DANTAI" disabled="true">{{
                                        ShuushiDocV5SeijiDantaiKbnConstants.SHIKIN_DANTAI_TEXT }}
                            </td>
                            <td>
                                <input type="radio" v-model="viewDto.dantaiKbn"
                                    :value="ShuushiDocV5SeijiDantaiKbnConstants.JOU18_2KOU_DANTAI" disabled="true">{{
                                        ShuushiDocV5SeijiDantaiKbnConstants.JOU18_2KOU_DANTAI_TEXT }}<br>
                                <input type="radio" v-model="viewDto.dantaiKbn"
                                    :value="ShuushiDocV5SeijiDantaiKbnConstants.SONOTA" disabled="true">{{
                                        ShuushiDocV5SeijiDantaiKbnConstants.SONOTA_TEXT }}<br>
                                <input type="radio" v-model="viewDto.dantaiKbn"
                                    :value="ShuushiDocV5SeijiDantaiKbnConstants.SONOTA_SHIBU" disabled="true">{{
                                        ShuushiDocV5SeijiDantaiKbnConstants.SONOTA_SHIBU_TEXT }}
                            </td>
                        </tr>
                    </tbody>
                </table>

                <br>

                <table>
                    <tbody>
                        <tr>
                            <td colspan="2">活動区域の区分</td>
                        </tr>
                        <tr>
                            <td>
                                <input type="radio" v-model="viewDto.katsudouKuikiKbn"
                                    :value="ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF" disabled="true">{{
                                        ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF_TEXT }}
                            </td>
                            <td>
                                <input type="radio" v-model="viewDto.katsudouKuikiKbn"
                                    :value="ShuushiDocV5KatsudouKuikiConstants.DOUITSU" disabled="true">{{
                                        ShuushiDocV5KatsudouKuikiConstants.DOUITSU_TEXT }}
                            </td>
                        </tr>
                    </tbody>
                </table>

                <br>

                <div style="display: flex;">
                    <div style="width: 45%;">
                        <table>
                            <tbody>
                                <tr>
                                    <td colspan="2">資金管理団体の有無</td>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <input type="radio" v-model="viewDto.umuShikinKanrenDantai"
                                            :value="ShuushiDocV5ShikinKanridantaiUmuConstants.ARI" disabled="true">{{
                                                ShuushiDocV5ShikinKanridantaiUmuConstants.ARI_TEXT }}<br>
                                        <input type="radio" v-model="viewDto.umuShikinKanrenDantai" class="left-space"
                                            :value="ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI" disabled="true">{{
                                                ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI_TEXT }}<br>
                                    </td>
                                </tr>

                                <tr>
                                    <td>
                                        公職の種類
                                    </td>
                                    <td>
                                        {{ shikinKoushokuShurui }}<br>
                                    </td>
                                </tr>

                                <tr>
                                    <td>
                                        届出をしたもの氏名
                                    </td>
                                    <td>
                                        {{ viewDto.shikinDaihyouName1 }} {{ viewDto.shikinDaihyouName2 }}
                                    </td>
                                </tr>

                            </tbody>
                        </table>

                    </div>
                    <div style="width: 45%;margin-left: 3%;">
                        <table>
                            <tbody>
                                <tr>
                                    <td colspan="2">国会議員関係政治団体の区分</td>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <input type="checkbox" v-model="isKokkaiGiinDantai1Kou"
                                            disabled="true">政治資金規正法19条の7 1項団体<br>
                                        <input type="checkbox" v-model="isKokkaiGiinDantai2Kou"
                                            disabled="true">政治資金規正法19条の7 2項団体
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        公職の氏名
                                    </td>
                                    <td>
                                        {{ viewDto.kokkaiGiin1NameLast }} {{ viewDto.kokkaiGiin1NameFirst }}
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        公職の種類
                                    </td>
                                    <td>
                                        {{ viewDto.kokkaiGiin1ShuuSan }} {{ viewDto.kokkaiGiin1GenKouho }}
                                    </td>
                                </tr>


                                <tr>
                                    <td>
                                        公職の氏名2
                                    </td>
                                    <td>
                                        {{ viewDto.kokkaiGiin2NameLast }} {{ viewDto.kokkaiGiin2NameFirst }}
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        公職の種類2
                                    </td>
                                    <td>
                                        {{ viewDto.kokkaiGiin2ShuuSan }} {{ viewDto.kokkaiGiin2GenKouho }}
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        公職の氏名3
                                    </td>
                                    <td>
                                        {{ viewDto.kokkaiGiin3NameLast }} {{ viewDto.kokkaiGiin3NameFirst }}
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        公職の種類3
                                    </td>
                                    <td>
                                        {{ viewDto.kokkaiGiin3ShuuSan }} {{ viewDto.kokkaiGiin3GenKouho }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div style="display: flex;">
                    <div style="width: 45%;">
                        <table>
                            <tbody>
                                <tr>
                                    <td colspan="2">資金管理団体特例期間</td>
                                </tr>

                                <tr>
                                    <td colspan="2">
                                        {{ viewDto.kanriDantaiPeriodStart }} から<br>
                                        {{ viewDto.kanriDantaiPeriodEnd }} まで
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        複数期間がある場合
                                    </td>
                                </tr>

                                <tr>
                                    <td colspan="2">
                                        {{ viewDto.kanriDantaiPeriodRest }}
                                    </td>
                                </tr>

                            </tbody>
                        </table>
                    </div>
                    <div style="width: 45%;">
                        <table>
                            <tbody>
                                <tr>
                                    <td colspan="2">国会議員政治団体特例期間</td>
                                </tr>

                                <tr>
                                    <td colspan="2">
                                        {{ viewDto.giinDantantaiTokureiPeriodStart }} から<br>
                                        {{ viewDto.giinDantantaiTokureiPeriodEnd }} まで
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        複数期間がある場合
                                    </td>
                                </tr>

                                <tr>
                                    <td colspan="2">
                                        {{ viewDto.giinDantantaiTokureiPeriodRest }}
                                    </td>
                                </tr>

                            </tbody>
                        </table>
                    </div>
                </div>


            </div>

        </div>
    </div>



</template>
<style scoped></style>
