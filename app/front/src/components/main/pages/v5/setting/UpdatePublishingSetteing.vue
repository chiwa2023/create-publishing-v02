<script setup lang="ts">
import type { SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import getTableYearList from '../../../utils/getTableYearList';
import { onMounted, ref, type Ref } from 'vue';
import { PublishingUnderLimitEntity, type PublishingUnderLimitEntityInterface } from '../../../entity/publishingUnderLimitEntity';
import getTableYear from '../../../utils/getTableYear';
import { ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';
import KingakuView from '../../../common/kingaku/KingakuView.vue';


// よく使う定数
// const BLANK: string = "";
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

// 年選択
const tableYearList: Ref<SelectOptionNumberDtoInterface[]> = ref(getTableYearList());
const selectedYear: Ref<number> = ref(getTableYear()); // 最初に設定した編集年

// 編集リスト(実質変更できるのは下限金額のみ)
const listLimit: Ref<PublishingUnderLimitEntityInterface[]> = ref([]);

onMounted(() => {
    getSetting();
});

function getSetting() {
    // TODO 必要な様式番号の分だけ法律上の設定を呼び出し
    listLimit.value.splice(0);

    // 収入
    listLimit.value.push(createEntityy(6));
    listLimit.value.push(createEntityy(7));
    listLimit.value.push(createEntityy(8));
    listLimit.value.push(createEntityy(9));
    listLimit.value.push(createEntityy(11));
    listLimit.value.push(createEntityy(12));

    // 支出(支出は国会議員政治団体区分で呼び出しが異なる)
    listLimit.value.push(createEntityy(14));
    listLimit.value.push(createEntityy(15));

}

function createEntityy(youshikiKbn: number): PublishingUnderLimitEntityInterface {
    const entity: PublishingUnderLimitEntityInterface = new PublishingUnderLimitEntity();
    entity.tableYear = selectedYear.value;
    entity.youshikiKbn = youshikiKbn;

    return entity;
}

function recieveKingaku(kingakuInput: number, index: number) {
    listLimit.value[index].underLimit = kingakuInput;
}

function onCancel() {
    history.back();
}
function onSave() {
    alert("設定を保存");
}
</script>
<template>

    <h1>収支報告書表示下限設定</h1>

    <h3>編集対象年指定</h3>
    <div class="one-line">
        <div class="left-area">
            発生年
        </div>
        <div class="right-area">
            <select v-model="selectedYear" @change="getSetting">
                <option v-for="year in tableYearList" :key="year.value" :value="year.value">{{ year.text }}</option>
            </select>
        </div>
    </div>

    <h3>様式番号ごと設定</h3>
    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>発生年</th>
                    <th>様式番号</th>
                    <th>法律表示下限</th>
                </tr>
                <tr v-for="(limit, index) in listLimit" :key="index">
                    <td>{{ limit.tableYear }}</td>
                    <td>様式区分：{{ limit.youshikiKbn }} <br> {{
                        ShuushiDocV5YoushikiKbnConstants.getLabel(limit.youshikiKbn) }}</td>
                    <td>
                        <KingakuView :kingaku="limit.underLimit" :index="index" @send-kingaku="recieveKingaku">
                        </KingakuView>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- フッタ -->
    <div class="footer">
        <button class="footer-button" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>


</template>
<style scoped></style>
