<script setup lang="ts">
import { AllSheet0719RealEstateDto, ShuushiDocV5YoushikiEdaShisanConstants, ShuushiDocV5YoushikiKbnConstants, type AllSheet0719RealEstateDtoInterface } from 'seijishikin-jp-normalize';
import { onMounted, ref, type Ref } from 'vue';
import { useRoute } from 'vue-router';
import RowV05Youshiki19 from '../row/RowV05Youshiki19.vue';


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
const viewDto: Ref<AllSheet0719RealEstateDtoInterface> = ref(new AllSheet0719RealEstateDto());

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


// dto.ichirenNo = 11;
// dto.tekiyou = "会計責任者　花子";
// dto.youto = "事務所";
// dto.kankeiShiyousha = "秘書";
// dto.shiyouYouto = "駐車場";
// dto.shiyouMenseki = "123.45";
// dto.shiyouKakaku = 97971;
// const sheet: Ref<Sheet071900RealEstateDtoInterface> = ref(new Sheet071900RealEstateDto());
// sheet.value.list.push(dto);
// sheet.value.kbnRealEstitate = 1;
// viewDto.value.listSheet0719.push(sheet.value);

function edaKbnString(kbn: number): string {
    switch (kbn) {
        case 1:
            return ShuushiDocV5YoushikiEdaShisanConstants.TOCHI;
        case 2:
            return ShuushiDocV5YoushikiEdaShisanConstants.TATEMONO;
        case 3:
            return ShuushiDocV5YoushikiEdaShisanConstants.SHAKUNYUUKIN;
    }
    return BLANK;
}

</script>
<template>
    <div v-for="sheet in viewDto.listSheet0719">
        その19
        <table>
            <tbody>
                <tr>
                    <td>&nbsp;</td>
                    <th colspan="3">3 {{ ShuushiDocV5YoushikiKbnConstants.REALESTATE_TEXT }}</th>
                </tr>
                <tr>
                    <td>&nbsp;</td>
                    <th colspan="3">不動産の内訳</th>
                    <th>項目別区分</th>
                    <td colspan="2">{{ sheet.kbnRealEstitate }} {{
                        ShuushiDocV5YoushikiEdaShisanConstants.getLabel(edaKbnString(sheet.kbnRealEstitate)) }} </td>
                </tr>
                <tr>
                    <th>行番号</th>
                    <th>摘要</th>
                    <th>用途</th>
                    <th>使用者と団体または団体代表者の関係</th>
                    <th>使用者ごとの用途</th>
                    <th>使用面積</th>
                    <th>対価の価額</th>
                </tr>
                <!-- 行処理 -->
                <tr v-for="rowDto in sheet.list">
                    <RowV05Youshiki19 :row-dto="rowDto"></RowV05Youshiki19>
                    <!-- 
                    <td>{{ rowDto.ichirenNo }}</td>
                    <td>{{ rowDto.tekiyou }}</td>
                    <td>{{ rowDto.youto }}</td>
                    <td>{{ rowDto.kankeiShiyousha }}</td>
                    <td>{{ rowDto.shiyouYouto }}</td>
                    <td>{{ rowDto.shiyouMenseki }}</td>
                    <td class="kingaku">{{ rowDto.shiyouKakaku }}</td>
                    -->

                </tr>
            </tbody>
        </table>
    </div>
</template>
<style scoped>
@import "../balancesheet_v05.css";
</style>
