<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';
import { useRoute } from 'vue-router';
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity';
import { PaymentCycleKbnConstants } from './paymentCycleKbnConstants';
import getKingakuString from '../../utils/getKingakuString';

// よく使う定数
// const BLANK: string = "";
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

// 編集Entity
const route = useRoute();
const viewEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

const minJoubun: number = 11; // 団体規則テンプレート条最初の条数は11条から始まる
const listArticle: Ref<string[]> = ref([]);
const maxArticleNo: Ref<number> = ref(INIT_NUMBER);
// queryを適用
onMounted(() => {
    if (route.query.data) {
        try {
            // 文字列からオブジェクトに復元
            viewEntity.value = JSON.parse(route.query.data as string);
            listArticle.value = viewEntity.value.addArticleContent.split("\n");
            maxArticleNo.value = minJoubun + listArticle.value.length;
        } catch (e) {
            console.error('データのパースに失敗しました', e);
        }
    }
});


</script>
<template>
    <div class="paper">
        <div class="one-line" style="text-align: center;">
            <span style="margin-left: auto;margin-right: auto;font-size: x-large;">
                {{ viewEntity.dantaiName01 }} 　団体規約
            </span>
        </div>
        <br>

        <div class="one-line" style="text-align: left;">
            (名称及び所在地)<br>
            第１条 本会は、{{ viewEntity.dantaiName01 }} と称し、主たる事務所を{{ viewEntity.jimushoJusho }} {{
                viewEntity.jimushoJushoTatemono
            }} におく。
        </div>

        <div class="one-line" style="text-align: left;">
            (政治団体の目的)<br>
            第２条：本会は、 {{ viewEntity.dantaiPurpose }}を本来の目的とし、あわせて会員相互の親睦を深めることを目的
            とする。
        </div>

        <div class="one-line" style="text-align: left;">
            (事業)<br>
            第３条：本会は、前条の目的を達成するため次の事業を行う。<br>{{ viewEntity.businessTextKiyaku }}
        </div>

        <div class="one-line" style="text-align: left;">
            (会員)<br>
            第４条：本会は、第２条の目的に賛同し、入会の意思(書面・電磁記録)を提出した者をもって会員とする。
        </div>

        <div class="one-line" style="text-align: left;">
            (役員)<br>
            第５条：本会に次の役員をおく。<br>
            代表者・会計責任者・会計職務代行者 {{ viewEntity.irregularPosts }}
        </div>

        <div class="one-line" style="text-align: left;">
            <div class="form-group-vertical">
                <div>
                    (役員の選出及び任期)
                </div>
                <div>
                    第６条：
                    <ol>
                        <li>役員は、総会において選出する。</li>
                        <li>役員の任期は１年とする。ただし、再任を妨げない。</li>
                    </ol>
                </div>
            </div>
        </div>

        <div class="one-line" style="text-align: left;">
            <div class="form-group-vertical">
                <div>
                    (会議)
                </div>
                <div>
                    第７条：
                    <ol>
                        <li>会長は、毎年１回の通常総会、その他必要に応じて臨時総会を招集する。</li>
                        <li>会長は、必要に応じ役員会を招集する。</li>
                    </ol>
                </div>
            </div>
        </div>

        <div class="one-line" style="text-align: left;">
            (経費)<br>
            第８条：本会の経費は、会費&nbsp; {{ PaymentCycleKbnConstants.getLabel(viewEntity.paymentCycleKbn) }} ごとに
            {{ getKingakuString(viewEntity.membershipFee) }}.-を徴収し、寄附金その他の収入をもって当てる。
        </div>

        <div class="one-line" style="text-align: left;">
            <div class="form-group-vertical">
                <div>
                    (会計年度及び会計監査)
                </div>
                <div>
                    第９条：
                    <ol>
                        <li>本会の会計年度は、毎年1月1日から12月31日までとする。</li>
                        <li>会計責任者は、本会の経理につき年１回監事による監査を受け、その監査意見書を付して総会に報告する。</li>
                    </ol>
                </div>
            </div>
        </div>

        <div class="one-line" style="text-align: left;">
            (規約の改廃)<br>
            第10条：本規約の改廃は、総会において決定する。
        </div>

        <div class="one-line" style="text-align: left;">
            <div class="form-group-vertical">
                <div>
                    (補則)
                </div>
                <div>
                    <span v-for="body in listArticle">{{ body }} <br></span>
                </div>
                <div>
                    第{{ maxArticleNo }}条：本規約に定めのない事項については、役員会で決定する。
                </div>
            </div>
        </div>

        <div class="one-line" style="text-align: left;">
            (附則)<br>
            本規約は、{{ viewEntity.establishDate }}より実施する。
        </div>
    </div>

</template>
<style scoped>
@import "./paper_a4.css";
</style>
