<script setup lang="ts">
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity';
import { computed, onMounted, ref, type ComputedRef, type Ref } from 'vue';
import getWarekiLong from '../../utils/getWarekiLong';
import { ShuushiDocV5KatsudouKuikiConstants, ShuushiDocV5SeijiDantaiKbnConstants } from 'seijishikin-jp-normalize';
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

// 編集Entity
const route = useRoute();
const viewEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

// queryを適用
onMounted(() => {
    if (route.query.data) {
        try {
            // 文字列からオブジェクトに復元
            viewEntity.value = JSON.parse(route.query.data as string);
        } catch (e) {
            console.error('データのパースに失敗しました', e);
        }
    }
});




// viewEntity.value.establishDateValueString = "2026-09-17";
// viewEntity.value.dantaiKbn = ShuushiDocV5SeijiDantaiKbnConstants.SEITOU
// viewEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
// viewEntity.value.kokkaiGiinDantaiKbn = 1;

// viewEntity.value.dantaiName01 = "ちゃらんぽらん政治団体";
// viewEntity.value.dantaiNameKana = "ちゃらんぽらんせいじだんたい";

// viewEntity.value.jimushoJusho = "和歌山県架空市湖畔町";
// viewEntity.value.jimushoJushoTatemono = "三角ビル305";


// viewEntity.value.daihyoushaNameLast = "代表者";
// viewEntity.value.daihyoushaNameFirst = "太郎";
// viewEntity.value.daihyoushaJuusho = "三重県山麓市架空町";
// viewEntity.value.daihyoushaJuushoTatemono = "傾斜ビル";
// viewEntity.value.daihyoushaPostalcode = "1234567";
// viewEntity.value.daihyoushaTelephon = "0987654";
// viewEntity.value.daihyoushaSeinengappi = "昭和25年11月11日";
// viewEntity.value.daihyoushaAppointmentDate = "平成25年9月9日";

// viewEntity.value.kaikeiSekinnshaNameLast = "会計責任者";
// viewEntity.value.kaikeiSekinnshaNameFirst = "花子";
// viewEntity.value.kaikeiSekinnshaJuusho = "三重県山麓市架空町";
// viewEntity.value.kaikeiSekinnshaJuushoTatemono = "傾斜ビル";
// viewEntity.value.kaikeiSekinnshaPostalcode = "1234567";
// viewEntity.value.kaikeiSekinnshaTelephon = "0987654";
// viewEntity.value.kaikeiSekinnshaSeinengappi = "昭和25年11月11日";
// viewEntity.value.kaikeiSekinnshaAppointmentDate = "平成25年9月9日";

// viewEntity.value.jimuTantousha1NameLast = "会計責任者代理";
// viewEntity.value.jimuTantousha1NameFirst = "一郎";
// viewEntity.value.jimuTantousha1Juusho = "三重県山麓市架空町";
// viewEntity.value.jimuTantousha1JuushoTatemono = "傾斜ビル";
// viewEntity.value.jimuTantousha1Postalcode = "1234567";
// viewEntity.value.jimuTantousha1Telephon = "0987654";
// viewEntity.value.jimuTantousha1Seinengappi = "昭和25年11月11日";
// viewEntity.value.jimuTantousha1AppointmentDate = "平成25年9月9日";

// viewEntity.value.jimuTantousha2NameLast = "事務担当者2";
// viewEntity.value.jimuTantousha2NameFirst = "次郎";

// viewEntity.value.jimuTantousha3NameLast = "事務担当者3";
// viewEntity.value.jimuTantousha3NameFirst = "三郎";








onMounted(() => {
    // お役所に提出する文書を模しているので常に和暦に変換
    viewEntity.value.establishDate = getWarekiLong(viewEntity.value.establishDateValueString);

    if (BLANK !== viewEntity.value.daihyoushaNameLast) {
        viewEntity.value.daihyoushaAppointmentDate = getWarekiLong(viewEntity.value.daihyoushaAppointmentDateValueString);
        viewEntity.value.daihyoushaSeinengappi = getWarekiLong(viewEntity.value.daihyoushaSeinengappiValueString);
    }
    if (BLANK !== viewEntity.value.kaikeiSekinnshaNameLast) {
        viewEntity.value.kaikeiSekinnshaAppointmentDate = getWarekiLong(viewEntity.value.kaikeiSekinnshaAppointmentDateValueString);
        viewEntity.value.kaikeiSekinnshaSeinengappi = getWarekiLong(viewEntity.value.kaikeiSekinnshaSeinengappiValueString);
    }
    if (BLANK !== viewEntity.value.jimuTantousha1NameLast) {
        viewEntity.value.jimuTantousha1AppointmentDate = getWarekiLong(viewEntity.value.jimuTantousha1AppointmentDateValueString);
        viewEntity.value.jimuTantousha1Seinengappi = getWarekiLong(viewEntity.value.jimuTantousha1SeinengappiValueString);
    }
});

const todokedesaki: ComputedRef<string> = computed(() => {
    if (ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF === viewEntity.value.katsudouKuikiKbn) {
        return "総務大臣"; // 総務省管轄
    } else {
        return viewEntity.value.prefName + "選挙管理委員会"; // 県選挙管理委員会
    }
});

//国会議員団体用 
const isKokkaiGiinDantai1Kou: ComputedRef<boolean> =
    computed(() => 1 == viewEntity.value.kokkaiGiinDantaiKbn || 3 == viewEntity.value.kokkaiGiinDantaiKbn);
const isKokkaiGiinDantai2Kou: ComputedRef<boolean> =
    computed(() => 2 == viewEntity.value.kokkaiGiinDantaiKbn || 3 == viewEntity.value.kokkaiGiinDantaiKbn);

const umuShikinAri: ComputedRef<boolean> = computed(() => 1 === viewEntity.value.umuShikinKanrenDantai);
const umuShikinNashi: ComputedRef<boolean> = computed(() => 0 === viewEntity.value.umuShikinKanrenDantai);

</script>
<template>

    <!-- A4縦サイズ -->
    <div class="paper">

        <div>政治団体設立届</div>

        <!-- 設立年月日和暦 -->
        <div style="text-align: right;">
            <div> {{ viewEntity.establishDate }}</div>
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
            <div>政治資金規正法第６条第１項の規定により、下記のとおり届け出ます。</div>
        </div>

        <div style="text-align: center;">
            <div>記</div>
        </div>
        <div style="text-align: center;">
            <table>
                <tbody>
                    <tr>
                        <th rowspan="4">(ふりがな)<br>名称</th>
                        <td rowspan="4" colspan="2">{{ viewEntity.dantaiNameKana }} <br>{{ viewEntity.dantaiName01 }}
                        </td>
                        <th colspan="2">政治団体の区分</th>
                    </tr>

                    <tr>
                        <td colspan="2">
                            <input type="radio" v-model="viewEntity.dantaiKbn"
                                :value="ShuushiDocV5SeijiDantaiKbnConstants.SEITOU" disabled="true">{{
                                    ShuushiDocV5SeijiDantaiKbnConstants.SEITOU_TEXT }}<br>
                            <input type="radio" v-model="viewEntity.dantaiKbn"
                                :value="ShuushiDocV5SeijiDantaiKbnConstants.SEITOU_SHIBU" disabled="true">{{
                                    ShuushiDocV5SeijiDantaiKbnConstants.SEITOU_SHIBU_TEXT }}<br>
                            <input type="radio" v-model="viewEntity.dantaiKbn"
                                :value="ShuushiDocV5SeijiDantaiKbnConstants.SHIKIN_DANTAI" disabled="true">{{
                                    ShuushiDocV5SeijiDantaiKbnConstants.SHIKIN_DANTAI_TEXT }}<br>
                            <input type="radio" v-model="viewEntity.dantaiKbn"
                                :value="ShuushiDocV5SeijiDantaiKbnConstants.JOU18_2KOU_DANTAI" disabled="true">{{
                                    ShuushiDocV5SeijiDantaiKbnConstants.JOU18_2KOU_DANTAI_TEXT }}<br>
                            <input type="radio" v-model="viewEntity.dantaiKbn"
                                :value="ShuushiDocV5SeijiDantaiKbnConstants.SONOTA" disabled="true">{{
                                    ShuushiDocV5SeijiDantaiKbnConstants.SONOTA_TEXT }}<br>
                            <input type="radio" v-model="viewEntity.dantaiKbn"
                                :value="ShuushiDocV5SeijiDantaiKbnConstants.SONOTA_SHIBU" disabled="true">{{
                                    ShuushiDocV5SeijiDantaiKbnConstants.SONOTA_SHIBU_TEXT }}
                        </td>
                    </tr>
                    <tr>
                        <th colspan="2">国会議員団体の区分</th>
                    </tr>
                    <tr>
                        <td colspan="2">
                            <input type="checkbox" v-model="isKokkaiGiinDantai1Kou" disabled="true">政治資金規正法19条の7
                            1項団体<br>
                            <input type="checkbox" v-model="isKokkaiGiinDantai2Kou" disabled="true">政治資金規正法19条の7 2項団体

                        </td>
                    </tr>

                    <tr>
                        <th>目的</th>
                        <td colspan="2">{{ viewEntity.dantaiPurpose }}</td>
                        <td>設立年月日</td>
                        <td>{{ viewEntity.establishDate }}</td>
                    </tr>
                    <tr>
                        <th>主たる事務所の所在地</th>
                        <td colspan="4">
                            郵便番号 <br>
                            {{ viewEntity.jimushoJusho }}<br>{{ viewEntity.jimushoJushoTatemono }}<br>
                            電話番号 <br>
                        </td>
                    </tr>
                    <tr>
                        <th>主たる活動区域</th>
                        <td colspan="4">{{ ShuushiDocV5KatsudouKuikiConstants.getLabel(viewEntity.katsudouKuikiKbn) }}
                        </td>
                    </tr>
                    <tr>
                        <th>代表者</th>
                        <td>
                            (ふりがな)<br>
                            氏名<br>
                            {{ viewEntity.daihyoushaNameLastKana }}　{{ viewEntity.daihyoushaNameFirstKana }}<br>
                            {{ viewEntity.daihyoushaNameLast }}　{{ viewEntity.daihyoushaNameFirst }}
                        </td>
                        <td>
                            (住所)<br>
                            (郵便番号) {{ viewEntity.daihyoushaPostalcode }}<br>
                            {{ viewEntity.daihyoushaJuusho }}<br>
                            {{ viewEntity.daihyoushaJuushoTatemono }}<br>
                            (電話番号){{ viewEntity.daihyoushaTelephon }}
                        </td>

                        <td>
                            (生年月日)<br>
                            {{ viewEntity.daihyoushaSeinengappi }}
                        </td>
                        <td>
                            (選任月日)<br>
                            {{ viewEntity.daihyoushaAppointmentDate }}
                        </td>
                    </tr>
                    <tr>
                        <th>会計責任者</th>
                        <td>
                            (ふりがな)<br>
                            氏名<br>
                            {{ viewEntity.kaikeiSekinnshaNameLastKana }}　{{ viewEntity.kaikeiSekinnshaNameFirstKana
                            }}<br>
                            {{ viewEntity.kaikeiSekinnshaNameLast }}　{{ viewEntity.kaikeiSekinnshaNameFirst }}
                        </td>
                        <td>
                            (住所)<br>
                            (郵便番号) {{ viewEntity.kaikeiSekinnshaPostalcode }}<br>
                            {{ viewEntity.kaikeiSekinnshaJuusho }}<br>
                            {{ viewEntity.kaikeiSekinnshaJuushoTatemono }}<br>
                            (電話番号){{ viewEntity.kaikeiSekinnshaTelephon }}
                        </td>

                        <td>
                            (生年月日)<br>
                            {{ viewEntity.kaikeiSekinnshaSeinengappi }}
                        </td>
                        <td>
                            (選任月日)<br>
                            {{ viewEntity.kaikeiSekinnshaAppointmentDate }}
                        </td>
                    </tr>
                    <tr>
                        <th>会計責任者の職務代行者</th>
                        <td>
                            (ふりがな)<br>
                            氏名<br>
                            {{ viewEntity.jimuTantousha1NameLastKana }}　{{ viewEntity.jimuTantousha1NameFirstKana }}<br>
                            {{ viewEntity.jimuTantousha1NameLast }}　{{ viewEntity.jimuTantousha1NameFirst }}
                        </td>
                        <td>
                            (住所)<br>
                            (郵便番号) {{ viewEntity.jimuTantousha1Postalcode }}<br>
                            {{ viewEntity.jimuTantousha1Juusho }}<br>
                            {{ viewEntity.jimuTantousha1JuushoTatemono }}<br>
                            (電話番号){{ viewEntity.jimuTantousha1Telephon }}
                        </td>

                        <td>
                            (生年月日)<br>
                            {{ viewEntity.jimuTantousha1Seinengappi }}
                        </td>
                        <td>
                            (選任月日)<br>
                            {{ viewEntity.jimuTantousha1AppointmentDate }}
                        </td>

                    </tr>
                    <tr>
                        <th>支部の有無</th>
                        <td><input type="checkbox" v-model="umuShikinAri" disabled="true">有<br><input type="checkbox"
                                v-model="umuShikinNashi" disabled="true">無 </td>
                        <th>課税上の優遇措置の適用関係の有無</th>
                        <td colspan="2"><input type="checkbox">有<br><input type="checkbox">無 </td>
                    </tr>
                    <tr>
                        <th rowspan="2" colspan="2">政治資金規正法第1 9 条の７第１項第１号に係る国会議員関係政治団体</th>
                        <td colspan="3">{{ viewEntity.politician1GiinShubetsuString }}・{{
                            viewEntity.politician1GenshokuKouhoString }}</td>
                    </tr>
                    <tr>
                        <td colspan="3">
                            代表者の公職の種類
                        </td>
                    </tr>

                    <tr>
                        <th rowspan="2" colspan="2">政治資金規正法第1 9 条の７第2項に係る国会議員関係政治団体</th>
                        <th>公職の候補者の氏名</th>
                        <th colspan="2">公職の候補者に係る公職の種類</th>
                    </tr>

                    <tr>
                        <td>
                            {{ viewEntity.politician1NameKana }}<br>
                            {{ viewEntity.politician1Name1 + "　" + viewEntity.politician1Name2 }}
                        </td>
                        <td colspan="2">
                            {{ viewEntity.politician1GiinShubetsuString }}・{{
                                viewEntity.politician1GenshokuKouhoString }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

</template>
<style scoped>
@import "./paper_a4.css";
</style>
