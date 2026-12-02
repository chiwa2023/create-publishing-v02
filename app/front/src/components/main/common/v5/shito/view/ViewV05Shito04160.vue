<script setup lang="ts">
import { Sheet0804Dto, ShuushiDocV5ReciptChounanConstants, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants, ShuushiDocV5YoushikiKbnConstants, type Sheet0804DtoInterface } from 'seijishikin-jp-normalize';
import { onMounted, ref, type Ref } from 'vue';
import getKingakuString from '../../../../utils/getKingakuString.ts';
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

const route = useRoute();
const viewDto: Ref<Sheet0804DtoInterface> = ref(new Sheet0804Dto());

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

function getKingakuBlankString(kingakuString: string) {
    if (BLANK === kingakuString) {
        return BLANK;
    } else {
        return new String(getKingakuString(parseInt(kingakuString)));

    }
}
</script>
<template>
    <div>
        その4
        <table>
            <tbody>
                <tr>
                    <td rowspan="2" class="no-print">&nbsp;</td>
                    <td rowspan="2" colspan="2">支出の内訳</td>
                    <td rowspan="2" colspan="2">項目別区分</td>
                    <th colspan="4">{{ ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU_TEXT }}</th>
                </tr>
                <tr>
                    <th colspan="4">{{ ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU_TEXT }}</th>
                </tr>
                <tr>
                    <th rowspan="2" class="no-print">行番号</th>
                    <th rowspan="2">支出の目的</th>
                    <th rowspan="2">全金額</th>
                    <th colspan="2">&nbsp;</th>
                    <th rowspan="2">年月日</th>
                    <th rowspan="2">支出先名称</th>
                    <th rowspan="2">支出先住所</th>
                    <th rowspan="2">備考</th>
                    <th rowspan="2" class="no-print">領収書を徴しがたかったもの</th>
                </tr>
                <tr>
                    <th>交付金充当</th>
                    <th>自団体充当</th>
                </tr>

                <!-- 行処理 -->
                <tr v-for="rowDto in viewDto.list">
                    <!--
                    <RowV05Youshiki04 :row-dto="rowDto"></RowV05Youshiki04>
                     -->
                    <td class="no-print">{{ rowDto.rowNo }}</td>
                    <td>{{ rowDto.usageItem }}</td>
                    <td class="kingaku">{{ getKingakuString(rowDto.amountAll) }}</td>
                    <td class="kingaku">{{ getKingakuString(rowDto.amountKoufukin) }}</td>
                    <td class="kingaku">{{ getKingakuString(rowDto.amountMyFunds) }}</td>
                    <td>{{ rowDto.accrualDate }}</td>
                    <td>{{ rowDto.payeeName }}</td>
                    <td>{{ rowDto.address }}</td>
                    <td>{{ rowDto.bikou }}</td>
                    <td class="no-print">{{ ShuushiDocV5ReciptChounanConstants.getLabel(rowDto.flgCollectRecipt) }}</td>
                </tr>
                <tr>
                    <td class="no-print">&nbsp;</td>
                    <th>その他の支出</th>
                    <td class="kingaku">{{ getKingakuString(viewDto.sonotaAmount) }}</td>
                    <td class="kingaku">{{ getKingakuBlankString(viewDto.sonotaKoufukin) }}</td>
                    <td class="kingaku">{{ getKingakuBlankString(viewDto.sonotaMyFunds) }}</td>
                    <td colspan="4">&nbsp;</td>
                </tr>
                <tr>
                    <td class="no-print">&nbsp;</td>
                    <th>合計</th>
                    <td class="kingaku">{{ getKingakuString(viewDto.amountAll) }}</td>
                    <td class="kingaku">{{ getKingakuString(viewDto.amountAllKoufukin) }}</td>
                    <td class="kingaku">{{ getKingakuString(viewDto.amountAllMyFunds) }}</td>
                    <td colspan="4">&nbsp;</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<style scoped>
@import "../shito_v05.css";
</style>
