<script setup lang="ts">
import type { Row071900RealEstateUseDtoInterface } from 'seijishikin-jp-normalize';
import getKingakuString from '../../../../utils/getKingakuString';

const props = defineProps<{ rowDto: Row071900RealEstateUseDtoInterface }>();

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
    <td>{{ props.rowDto.ichirenNo }}</td>
    <td>{{ props.rowDto.tekiyou }}</td>
    <td>{{ props.rowDto.youto }}</td>
    <td>{{ props.rowDto.kankeiShiyousha }}</td>
    <td>{{ props.rowDto.shiyouYouto }}</td>
    <td>{{ props.rowDto.shiyouMenseki }}</td>
    <td class="kingaku">{{ getKingakuString(props.rowDto.shiyouKakaku) }}</td>
</template>
<style scoped>
@import "../balancesheet_v05.css";
</style>
