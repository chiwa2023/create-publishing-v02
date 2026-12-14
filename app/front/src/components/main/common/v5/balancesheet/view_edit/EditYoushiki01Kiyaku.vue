<script setup lang="ts">
import { computed, ref, watch, type ComputedRef, type Ref } from 'vue';
import type { SeijidantaiMasterEntityInterface } from '../../../../entity/seijidantaiMasterEntity';
import { PaymentCycleKbnConstants } from '../../../establish/paymentCycleKbnConstants';
import KingakuView from '../../../kingaku/KingakuView.vue';
import InputArticle from '../../../establish/InputArticle.vue';
import type { ArticleBodyDtoInterface } from '../../../../dto/establish/articleBodyDto';
import getWarekiLong from '../../../../utils/getWarekiLong';

const props = defineProps<{
    editEntity: SeijidantaiMasterEntityInterface;
    disablePurposeEdit: boolean;
    isUseInput: boolean;
}>();

const BLANK: string = "";
const INIT_BOOLEAN: boolean = false;
const minJoubun: number = 11; // 団体規則テンプレート条最初の条数は11条から始まる
const kiyakuJoubunNo: Ref<number> = ref(minJoubun);

const hasBusinessOrgPublish: Ref<boolean> = ref(INIT_BOOLEAN);
const hasBusinessPubRelation: Ref<boolean> = ref(INIT_BOOLEAN);
const hasBusinessHeldParty: Ref<boolean> = ref(INIT_BOOLEAN);
const businessTextOther: Ref<string> = ref(BLANK);

// 規約事業テキストを復元
watch(
    () => props.editEntity.businessTextKiyaku,
    (val) => {
        if (val) {
            hasBusinessOrgPublish.value = val.includes("機関誌発行事業");
            hasBusinessPubRelation.value = val.includes("宣伝事業");
            hasBusinessHeldParty.value = val.includes("政治資金パーティの開催");
            const other = val
                .replace("機関誌発行事業", "")
                .replace("宣伝事業", "")
                .replace("政治資金パーティの開催", "")
                .replace(/^[・\s]+|[・\s]+$/g, "")
                .replace(/・{2,}/g, "・");
            businessTextOther.value = other;
        }
    },
    { immediate: true }
);

// 追加条文から条文番号を復元
watch(
    () => props.editEntity.addArticleContent,
    (val) => {
        if (val) {
            const listJoubun: string[] = val.split("\n").filter((line) => line.trim() !== "");
            kiyakuJoubunNo.value = minJoubun + listJoubun.length;
        } else {
            kiyakuJoubunNo.value = minJoubun;
        }
    },
    { immediate: true }
);

const businessTextKiyaku: ComputedRef<string> = computed(() => {
    let body = BLANK;
    if (hasBusinessOrgPublish.value) {
        body = body + "機関誌発行事業";
    }
    if (hasBusinessPubRelation.value) {
        body = body + (body === BLANK ? BLANK : "・") + "宣伝事業";
    }
    if (hasBusinessHeldParty.value) {
        body = body + (body === BLANK ? BLANK : "・") + "政治資金パーティの開催";
    }
    if (BLANK !== businessTextOther.value && null !== businessTextOther.value && undefined !== businessTextOther.value) {
        body = body + (body === BLANK ? BLANK : "・") + businessTextOther.value;
    }

    props.editEntity.businessTextKiyaku = body;

    return body;
});

function recieveKingaku(kingakuInput: number) {
    props.editEntity.membershipFee = kingakuInput;
}

const isVisibleArticle: Ref<boolean> = ref(INIT_BOOLEAN);

function onInputArticle() {
    isVisibleArticle.value = true;
}

function recieveCancelKiyakuArticle() {
    isVisibleArticle.value = false;
}

function recieveKiyakuArticleInterface(listArticle: ArticleBodyDtoInterface[]) {
    let body = BLANK;
    for (const dto of listArticle) {
        body = body + "第" + dto.tohshiNo + "条：" + dto.bodyString + "\n";
    }
    props.editEntity.addArticleContent = body;
    kiyakuJoubunNo.value = minJoubun + listArticle.length;
    isVisibleArticle.value = false;
}
</script>

<template>
    <!-- 団体規約 -->
    <h3>団体規約</h3>

    <div class="one-line">
        <div class="left-area">
            (名称及び所在地)
        </div>
        <div class="right-area">
            第１条：本会は、&nbsp; {{ editEntity.dantaiName01 }}&nbsp;と称し、主たる事務所を下記住所ににおく。<br>
            {{ editEntity.jimushoJusho + editEntity.jimushoJushoTatemono }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (政治団体の目的)
        </div>
        <div class="right-area">
            第２条：本会は、<input type="text" v-model="editEntity.dantaiPurpose" class="max-input"
                :disabled="disablePurposeEdit && isUseInput">を本来の目的とし、あわせて会員相互の親睦を深めることを目的
            とする。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (事業)
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    第３条：本会は、前条の目的を達成するため次の事業を行う。
                </div>

                <div>
                    <textarea v-model="businessTextKiyaku" class="max-input" disabled="true"></textarea>
                </div>
                <div>
                    <input type="checkbox" v-model="hasBusinessOrgPublish">機関誌発行事業
                    <input type="checkbox" v-model="hasBusinessPubRelation" class="left-space">宣伝事業
                    <input type="checkbox" v-model="hasBusinessHeldParty" class="left-space">政治資金パーティ開催
                </div>
                <div>
                    <input type="text" v-model="businessTextOther" placeholder="その他の事業をフリーで入力" class="max-input">
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (会員)
        </div>
        <div class="right-area">
            第４条：本会は、第２条の目的に賛同し、入会の意思(書面・電磁記録)を提出した者をもって会員とする。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (役員)
        </div>
        <div class="right-area">
            第５条：本会に次の役員をおく。 代表者・会計責任者・会計職務代行者<br>
            <input type="text" v-model="editEntity.irregularPosts" placeholder="規制以上に役職者を追加する場合は自由記述する"
                class="name-input">。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (役員の選出及び任期)
        </div>
        <div class="right-area">
            第６条：
            <ol>
                <li>役員は、総会において選出する。</li>
                <li>役員の任期は１年とする。ただし、再任を妨げない。</li>
            </ol>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (会議)
        </div>
        <div class="right-area">
            第７条：
            <ol>
                <li>会長は、毎年１回の通常総会、その他必要に応じて臨時総会を招集する。</li>
                <li>会長は、必要に応じ役員会を招集する。</li>
            </ol>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (経費)
        </div>
        <div class="right-area">
            第８条：本会の経費は、会費&nbsp;<select v-model="editEntity.paymentCycleKbn">
                <option :value="PaymentCycleKbnConstants.YEAR">{{ PaymentCycleKbnConstants.YEAR_TEXT }}</option>
                <option value="PaymentCycleKbnConstants.YEAR_HALF">{{ PaymentCycleKbnConstants.YEAR_HALF_TEXT }}
                </option>
                <option value="PaymentCycleKbnConstants.MONTH">{{ PaymentCycleKbnConstants.MONTH }}</option>
                <option value="PaymentCycleKbnConstants.NO_SET">{{ PaymentCycleKbnConstants.NO_SET }}</option>
            </select>ごとに

            <KingakuView :kingaku="editEntity.membershipFee" :index="0" @send-kingaku="recieveKingaku"></KingakuView>

            を徴収し、寄附金その他の収入をもって当てる。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (会計年度及び会計監査)
        </div>
        <div class="right-area">
            第９条：
            <ol>
                <li>本会の会計年度は、毎年１月１日から１２月３１日までとする。</li>
                <li>会計責任者は、本会の経理につき年１回監事による監査を受け、その監査意見書を付して総会に報告する。</li>
            </ol>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (規約の改廃)
        </div>
        <div class="right-area">
            第10条：本規約の改廃は、総会において決定する。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (補則)
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <button @click="onInputArticle">条文を追加する</button>
                </div>
                <div>
                    <textarea v-model="editEntity.addArticleContent" placeholder="あればその他追加条文をフリーで入力" class="max-input"
                        disabled="true"></textarea>
                </div>
                <div>
                    第{{ kiyakuJoubunNo }}条：本規約に定めのない事項については、役員会で決定する。
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (附則)
        </div>
        <div class="right-area">
            本規約は、{{ getWarekiLong(editEntity.establishDateValueString) }}より実施する。
        </div>
    </div>

    <!-- 追加条文入力コンポーネント -->
    <div v-if="isVisibleArticle" class="overBackground"></div>
    <div v-if="isVisibleArticle" class="overComponent">
        <InputArticle @send-cancel-kiyaku-article="recieveCancelKiyakuArticle"
            @send-kiyaku-article-interface="recieveKiyakuArticleInterface"></InputArticle>
    </div>
</template>
<style scoped></style>
