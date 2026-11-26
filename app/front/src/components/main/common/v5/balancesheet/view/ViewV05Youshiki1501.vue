<script setup lang="ts">
import { AllSheet0715ExpenseDto, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants, ShuushiDocV5YoushikiKbnConstants, type AllSheet0715ExpenseDtoInterface } from 'seijishikin-jp-normalize';
import { onMounted, ref, type Ref } from 'vue';
import getKingakuString from '../../../../utils/getKingakuString';
import RowV05Youshiki15 from '../row/RowV05Youshiki15.vue';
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
const viewDto: Ref<AllSheet0715ExpenseDtoInterface> = ref(new AllSheet0715ExpenseDto());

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

// const sheet: Sheet071501OrganizationalActivityDtoInterface = new Sheet071501OrganizationalActivityDto();
// sheet.himoku = "渉外費";
// sheet.pageTotal = 4972;
// sheet.sonotaTotal = "467";

// const rowDto: Row071415OrdinaryExpensesDtoInterface = new Row071415OrdinaryExpensesDto();
// rowDto.ichirenNo = 133;
// rowDto.mokuteki = "通信費";
// rowDto.accrualDate = "2026-10-11";
// rowDto.kingaku = 49873;
// rowDto.name = "格安ネット";
// rowDto.jusho = "山形県架空市湖畔町";
// rowDto.bikou = "aaaa";
// rowDto.flgKouufukin = 1;
// rowDto.flgRyoushuusho = 1;

// sheet.list.push(rowDto);
// viewDto.value.allSheetKbn071501Dto.list.push(sheet);

</script>
<template>
    <div v-for="sheet in viewDto.allSheetKbn071501Dto.list">
        その15
        <table>
            <tbody>
                <tr>
                    <td rowspan="2">&nbsp;</td>
                    <th rowspan="2" colspan="2">{{ ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI_TEXT }}</th>
                    <td rowspan="2" colspan="2">項目別区分</td>
                    <th colspan="2">(1){{ ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SOSHIKI_KATSUDOU_TEXT }}
                    </th>
                </tr>
                <tr>
                    <th colspan="2">{{ sheet.himoku }}</th>
                </tr>
                <tr>
                    <th>行番号</th>
                    <th>支出の目的</th>
                    <th>金額</th>
                    <th>年月日</th>
                    <th>支出先名称</th>
                    <th>支出先住所</th>
                    <th>備考</th>
                    <th class="no-print">領収書を徴しがたかったもの</th>
                    <th class="no-print">交付金にかかる支出 </th>
                </tr>
                <tr v-for="rowDto in sheet.list">
                    <RowV05Youshiki15 :row-dto="rowDto"></RowV05Youshiki15>
                    <!-- 
                    <td>{{ rowDto.ichirenNo }}</td>
                    <td>{{ rowDto.mokuteki }}</td>
                    <td class="kingaku">{{ getKingakuString(rowDto.kingaku) }}</td>
                    <td>{{ rowDto.accrualDate }}</td>
                    <td>{{ rowDto.name }}</td>
                    <td>{{ rowDto.jusho }}</td>
                    <td>{{ rowDto.bikou }}</td>
                    <td class="no-print">{{ ShuushiDocV5ReciptChounanConstants.getLabel(rowDto.flgRyoushuusho) }}</td>
                    <td class="no-print">{{ ShuushiDocV5KoufukinShishutsuConstants.getLabel(rowDto.flgKouufukin) }}</td>
                    -->
                </tr>
                <tr>
                    <td>&nbsp;</td>
                    <th>その他の支出</th>
                    <td class="kingaku">{{ getKingakuString(Number(sheet.sonotaTotal)) }}</td>
                    <td colspan="4">&nbsp;</td>
                </tr>
                <tr>
                    <td>&nbsp;</td>
                    <th>合計</th>
                    <td class="kingaku">{{ getKingakuString(sheet.pageTotal) }}</td>
                    <td colspan="4">&nbsp;</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<style scoped>
@import "../balancesheet_v05.css";
</style>
