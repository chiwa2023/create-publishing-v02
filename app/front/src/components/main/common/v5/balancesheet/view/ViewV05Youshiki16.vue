<script setup lang="ts">
import { AllSheet0716RelatedToGrantsDtoDto, ShuushiDocV5YoushikiKbnConstants, type AllSheet0716RelatedToGrantsDtoDtoInterface } from 'seijishikin-jp-normalize';
import { onMounted, ref, type Ref } from 'vue';
import getKingakuString from '../../../../utils/getKingakuString';
import RowV05Youshiki16 from '../row/RowV05Youshiki16.vue';
import { useRoute } from 'vue-router';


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
const viewDto: Ref<AllSheet0716RelatedToGrantsDtoDtoInterface> = ref(new AllSheet0716RelatedToGrantsDtoDto());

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

// viewDto.value.sheet071600ExpendituresRelatedToGrantsDto.pageTotal = 4266;
// const dto: Row071600ExpendituresGrantsDtoInterface = new Row071600ExpendituresGrantsDto();
// dto.ichirenNo = 133;
// dto.shishutsuKoumoku = "通信費";
// dto.accrualDate = "2026-10-11";
// dto.kingaku = 49873;
// dto.honShibuName = "格安ネット";
// dto.jusho = "山形県架空市湖畔町";
// dto.biko = "aaaa";

// viewDto.value.sheet071600ExpendituresRelatedToGrantsDto.list.push(dto);

</script>
<template>
    <div>
        その16
        <table>
            <tbody>
                <tr>
                    <td>&nbsp;</td>
                    <th colspan="6">{{ ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU_TEXT }}</th>
                </tr>
                <tr>
                    <th>行番号</th>
                    <th>支出の目的</th>
                    <th>金額</th>
                    <th>年月日</th>
                    <th>支出先名称</th>
                    <th>支出先住所</th>
                    <th>備考</th>
                </tr>
                <tr v-for="rowDto in viewDto.sheet071600ExpendituresRelatedToGrantsDto.list">
                    <RowV05Youshiki16 :row-dto="rowDto"></RowV05Youshiki16>
                    <!-- 
                    <td>{{ rowDto.ichirenNo }}</td>
                    <td>{{ rowDto.shishutsuKoumoku }}</td>
                    <td class="kingaku">{{ getKingakuString(rowDto.kingaku) }}</td>
                    <td>{{ rowDto.accrualDate }}</td>
                    <td>{{ rowDto.honShibuName }}</td>
                    <td>{{ rowDto.jusho }}</td>
                    <td>{{ rowDto.biko }}</td>
                    -->
                </tr>
                <tr>
                    <td>&nbsp;</td>
                    <th>合計</th>
                    <td class="kingaku">{{
                        getKingakuString(viewDto.sheet071600ExpendituresRelatedToGrantsDto.pageTotal)
                    }}</td>
                    <td colspan="4">&nbsp;</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<style scoped>
@import "../balancesheet_v05.css";
</style>
