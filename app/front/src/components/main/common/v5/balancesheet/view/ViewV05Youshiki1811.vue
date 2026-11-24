<script setup lang="ts">
import { AllSheet0718AssetsDto, ShuushiDocV5YoushikiEdaShisanConstants, type AllSheet0718AssetsDtoInterface } from 'seijishikin-jp-normalize';
import { onMounted, ref, type Ref } from 'vue';
import { useRoute } from 'vue-router';
import RowV05Youshiki18 from '../row/RowV05Youshiki18.vue';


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

const route = useRoute();
const viewDto: Ref<AllSheet0718AssetsDtoInterface> = ref(new AllSheet0718AssetsDto());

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

</script>
<template>
    <div>
        その18<br>2 資産用の項目別内訳
        <table>
            <tbody>
                <tr>
                    <td>&nbsp;</td>
                    <th colspan="4">{{ ShuushiDocV5YoushikiEdaShisanConstants.SHISETSU_RIYOU }} {{
                        ShuushiDocV5YoushikiEdaShisanConstants.SHISETSU_RIYOU_TEXT }}</th>
                </tr>
                <tr>
                    <th>行番号</th>
                    <th>摘要</th>
                    <th>金額</th>
                    <th>年月日</th>
                    <th>備考</th>
                </tr>
                <tr v-for="rowDto in viewDto.allSheetKbn071811Dto.sheet071811FacilityUsageRightsAmongAssetsDto.list">
                    <RowV05Youshiki18 :row-dto="rowDto"></RowV05Youshiki18>
                    <!-- 
                    <td>{{ rowDto.ichirenNo }}</td>
                    <td>{{ rowDto.tekiyou }}</td>
                    <td>{{ getKingakuString(rowDto.kingaku) }}</td>
                    <td>{{ rowDto.accrualDate }}</td>
                    <td>{{ rowDto.biko }}</td>
                    -->
                </tr>
            </tbody>
        </table>
    </div>
</template>
<style scoped>
@import "../balancesheet_v05.css";
</style>
