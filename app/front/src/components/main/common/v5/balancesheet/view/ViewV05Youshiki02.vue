<script setup lang="ts">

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


</script>
<template>
    <!--
    <div>
        <table>
                        </tbody>

            <tr>
                <td>&nbsp;</td>
                <th colspan="4">{{ ShuushiDocV5YoushikiKbnConstants.SHAKUNYUKIN_TEXT }}</th>
            </tr>
            <tr>
                <th>行番号</th>
                <th>事業の種類</th>
                <th>金額</th>
                <th>備考</th>
            </tr>
            <tr v-for="dto in viewDto.sheet070400BorrowedMoneyDto.list">
                <td></td>


            </tr>
            <tr>
                <td>&nbsp;</td>
                <th>合計</th>
                <td>{{ viewDto.sheet070400BorrowedMoneyDto.pageTotal }}</td>
                <td>&nbsp;</td>
            </tr>
            </tbody>

        </table>
    </div>
     -->
</template>
<style scoped>
@import "../balancesheet_v05.css";
</style>
