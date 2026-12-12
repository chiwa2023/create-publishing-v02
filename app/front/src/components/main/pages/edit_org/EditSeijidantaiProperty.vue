<script setup lang="ts">
import { onMounted, ref, toRaw, type Ref } from 'vue';
import EditViewV05Youshiki01 from '../../common/v5/balancesheet/view_edit/EditViewV05Youshiki01.vue';
import { useRouter } from 'vue-router';
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity.ts';
import { Sheet070100CoverOrganizationDto, type Sheet070100CoverOrganizationDtoInterface } from 'seijishikin-jp-normalize';
import RoutePathConstants from '../../../../routePathConstants.ts';
import { IdoutodokeDto, type IdoutodokeDtoInterface } from '../../dto/establish/idoutodokeDto.ts';
import getWarekiLong from '../../utils/getWarekiLong.ts';
import { KanrenshaSeijidantaiDto, type KanrenshaSeijidantaiDtoInterface } from 'seijishikin-jp-normalize_common-tool';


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


// 編集Entity
const router = useRouter();
const editEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());
const oldEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

onMounted(() => {

    // back側から前回データ呼び出し処理
    const mockEntity: SeijidantaiMasterEntityInterface = new SeijidantaiMasterEntity();
    // TODO mockデータを入れる
    // editEntity.value.establishDateValueString = "2026-09-17";
    mockEntity.kaikeiSekinnshaKanrenshaCode = "123-abc";
    mockEntity.poliOrgNo = "123";
    mockEntity.dantaiName01 = "いいかげん政治団体";
    mockEntity.dantaiNameKana = "いいかげんｎせいじだんたい";

    // editEntity.value.jimushoJusho = "和歌山県架空市湖畔町";
    // editEntity.value.jimushoJushoTatemono = "三角ビル305";

    // viewEntity.value.daihyoushaNameLast = "代表者";
    // viewEntity.value.daihyoushaNameFirst = "太郎";
    // viewEntity.value.daihyoushaJuusho = "三重県山麓市架空町";
    // viewEntity.value.daihyoushaJuushoTatemono = "傾斜ビル";
    // viewEntity.value.daihyoushaPostalcode = "1234567";
    // viewEntity.value.daihyoushaTelephon = "0987654";
    // viewEntity.value.daihyoushaSeinengappi = "昭和25年11月11日";
    // viewEntity.value.daihyoushaAppointmentDate = "平成25年9月9日";

    // viewEntity.value.kaikeiSekinnshaNameLast = "会計責任者";
    // viewEntity.value.kaikeiSekinnshaNameFirst = "花子";
    // viewEntity.value.kaikeiSekinnshaJuusho = "三重県山麓市架空町";
    // viewEntity.value.kaikeiSekinnshaJuushoTatemono = "傾斜ビル";
    // viewEntity.value.kaikeiSekinnshaPostalcode = "1234567";
    // viewEntity.value.kaikeiSekinnshaTelephon = "0987654";
    // viewEntity.value.kaikeiSekinnshaSeinengappi = "昭和25年11月11日";
    // viewEntity.value.kaikeiSekinnshaAppointmentDate = "平成25年9月9日";

    // viewEntity.value.jimuTantousha1NameLast = "会計責任者代理";
    // viewEntity.value.jimuTantousha1NameFirst = "一郎";
    // viewEntity.value.jimuTantousha1Juusho = "三重県山麓市架空町";
    // viewEntity.value.jimuTantousha1JuushoTatemono = "傾斜ビル";
    // viewEntity.value.jimuTantousha1Postalcode = "1234567";
    // viewEntity.value.jimuTantousha1Telephon = "0987654";
    // viewEntity.value.jimuTantousha1Seinengappi = "昭和25年11月11日";
    // viewEntity.value.jimuTantousha1AppointmentDate = "平成25年9月9日";

    // editEntity.value.jimuTantousha2NameLast = "事務担当者2";
    // editEntity.value.jimuTantousha2NameFirst = "次郎";

    // editEntity.value.jimuTantousha3NameLast = "事務担当者3";
    // editEntity.value.jimuTantousha3NameFirst = "三郎";

    // editEntity.value.dantaiKbn = ShuushiDocV5SeijiDantaiKbnConstants.SEITOU
    // editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
    // editEntity.value.kokkaiGiinDantaiKbn = 1;

    // 異動届には提出前データが必要なのでディープコピーで手元に残す
    editEntity.value = mockEntity;
    oldEntity.value = structuredClone(toRaw(mockEntity));
});

function onPreviewIdoutodoke() {
    const idoutodokeDto: IdoutodokeDtoInterface = new IdoutodokeDto();

    // 日付は和暦正式名称に
    editEntity.value.petitionDate = getWarekiLong(editEntity.value.petitionDateValueString);
    editEntity.value.establishDate = getWarekiLong(editEntity.value.establishDateValueString);

    idoutodokeDto.previousEntity = oldEntity.value;
    idoutodokeDto.editEntity = editEntity.value;

    const objectString: string = JSON.stringify(idoutodokeDto);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SEIJIDANTAI_IDOUTODOKE,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}



function onPreviewDantaiKiyaku() {
    // 日付は和暦正式名称に
    editEntity.value.petitionDate = getWarekiLong(editEntity.value.petitionDateValueString);
    editEntity.value.establishDate = getWarekiLong(editEntity.value.establishDateValueString);

    const objectString: string = JSON.stringify(editEntity.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SEIJIDANTAI_DANTAI_KIYAKU,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}


function onPreviewBalancesheet() {

    // 編集Dto
    const editDto: Ref<Sheet070100CoverOrganizationDtoInterface> = ref(new Sheet070100CoverOrganizationDto());

    editDto.value.dantaiNameKana = editEntity.value.dantaiNameKana;
    editDto.value.dantaiName01 = editEntity.value.dantaiName01;

    editDto.value.jimushoJusho = editEntity.value.jimushoJusho;
    editDto.value.jimushoJushoTatemono = editEntity.value.jimushoJushoTatemono;

    editDto.value.daihyoushaNameLast = editEntity.value.daihyoushaNameLast;
    editDto.value.daihyoushaNameFirst = editEntity.value.daihyoushaNameFirst;
    editDto.value.kaikeiSekinnshaNameLast = editEntity.value.kaikeiSekinnshaNameLast;
    editDto.value.kaikeiSekinnshaNameFirst = editEntity.value.kaikeiSekinnshaNameFirst;

    // 事務担当者
    editDto.value.jimuTantousha1NameLast = editEntity.value.jimuTantousha1NameLast;
    editDto.value.jimuTantousha1NameFirst = editEntity.value.jimuTantousha1NameFirst;
    editDto.value.jimuTantousha1Tel = editEntity.value.jimuTantousha1Telephon;
    editDto.value.jimuTantousha2NameLast = editEntity.value.jimuTantousha2NameLast;
    editDto.value.jimuTantousha2NameFirst = editEntity.value.jimuTantousha2NameFirst;
    editDto.value.jimuTantousha2Tel = editEntity.value.jimuTantousha2Tel;
    editDto.value.jimuTantousha3NameLast = editEntity.value.jimuTantousha3NameLast;
    editDto.value.jimuTantousha3NameFirst = editEntity.value.jimuTantousha3NameFirst;
    editDto.value.jimuTantousha3Tel = editEntity.value.jimuTantousha3Tel;

    editDto.value.dantaiKbn = editEntity.value.dantaiKbn;
    editDto.value.katsudouKuikiKbn = editEntity.value.katsudouKuikiKbn;
    // TODO 国会議員団体区分
    // 0…未選択
    // 1…1項団体
    // 2…2項団体
    // 3…双方に該当
    // 双方に該当するが存在するためチェックボックスでないとダメ
    // 現職の議員が代表を務めて、他の議員も応援する目的の団体、ってこと?
    editDto.value.kokkaiGiinDantaiKbn = 1;

    // 資金管理団体
    editDto.value.umuShikinKanrenDantai = editEntity.value.umuShikinKanrenDantai;
    editDto.value.koushokuName = editEntity.value.koushokuName;
    editDto.value.koushokuGenKouho = editEntity.value.koushokuGenKouho;
    editDto.value.shikinDaihyouName1 = editEntity.value.shikinDaihyouName1;
    editDto.value.shikinDaihyouName2 = editEntity.value.shikinDaihyouName2;
    editDto.value.kanriDantaiPeriodEnd = editEntity.value.kanriDantaiPeriodEnd;
    editDto.value.kanriDantaiPeriodStart = editEntity.value.kanriDantaiPeriodStart;
    editDto.value.kanriDantaiPeriodRest = editEntity.value.kanriDantaiPeriodRest;

    // 19条7項団体
    editDto.value.kokkaiGiin1GenKouho = editEntity.value.politician1GenshokuKouhoString;
    editDto.value.kokkaiGiin1NameLast = editEntity.value.politician1Name1;
    editDto.value.kokkaiGiin1NameFirst = editEntity.value.politician1Name2;
    editDto.value.kokkaiGiin1ShuuSan = editEntity.value.politician1GiinShubetsuString;
    editDto.value.kokkaiGiin2GenKouho = editEntity.value.politician2GenshokuKouhoString;
    editDto.value.kokkaiGiin2NameLast = editEntity.value.politician2Name1;
    editDto.value.kokkaiGiin2NameFirst = editEntity.value.politician2Name2;
    editDto.value.kokkaiGiin2ShuuSan = editEntity.value.politician2GiinShubetsuString;
    editDto.value.kokkaiGiin3GenKouho = editEntity.value.politician3GenshokuKouhoString;
    editDto.value.kokkaiGiin3NameLast = editEntity.value.politician3Name1;
    editDto.value.kokkaiGiin3NameFirst = editEntity.value.politician3Name2;
    editDto.value.kokkaiGiin3ShuuSan = editEntity.value.politician3GiinShubetsuString;
    editDto.value.giinDantantaiTokureiPeriodEnd = editEntity.value.giinDantantaiTokureiPeriodEnd;
    editDto.value.giinDantantaiTokureiPeriodStart = editEntity.value.giinDantantaiTokureiPeriodStart;
    editDto.value.giinDantantaiTokureiPeriodRest = editEntity.value.giinDantantaiTokureiPeriodRest

    const objectString: string = JSON.stringify(editDto.value);
    const resolved = router.resolve({
        path: RoutePathConstants.PAGE_SHUUSHI_V05_01,
        query: {
            tab: 'posts',
            data: objectString
        },
    });
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
}

function recieveSeijidantaiMasterEntityInterface(entity: SeijidantaiMasterEntityInterface) {
    editEntity.value = structuredClone(toRaw(entity));
}


function onCancel() {
    history.back();
}
function onSave() {
    alert("政治団体更新");

    // 関連者に変更がある場合は関連者backにも編子を入れる必要がある
    const kanrenshaDto: KanrenshaSeijidantaiDtoInterface = new KanrenshaSeijidantaiDto();
    kanrenshaDto.inputOrgNameDto; // 編集コンポーネントから丸ごともらってくる必要がある
    kanrenshaDto.inputAccessDto; // 編集コンポーネントからら丸ごともらってくる必要がある
    kanrenshaDto.inputAddressDto; // 編集コンポーネントからら丸ごともらってくる必要がある
    // 代表者と会計責任者はpropertyの複写でOK
    kanrenshaDto.orgDelegateLeastDto.personKanrenshaCode = editEntity.value.daihyoushaKanrenshaCode;
    kanrenshaDto.orgDelegateLeastDto.personName = editEntity.value.daihyoushaNameLast + editEntity.value.daihyoushaNameFirst;
    kanrenshaDto.accounrMgrLeastDto.personKanrenshaCode = editEntity.value.kaikeiSekinnshaKanrenshaCode;
    kanrenshaDto.accounrMgrLeastDto.personName = editEntity.value.kaikeiSekinnshaNameLast + editEntity.value.kaikeiSekinnshaNameFirst;
    // 政治団体のその他の属性は2件のみ
    kanrenshaDto.poliOrgNo = editEntity.value.poliOrgNo;
    kanrenshaDto.dantaiKbn = editEntity.value.dantaiKbn;

    // その他の報告書作成にはeditEntityを投げて修正

}

</script>
<template>

    <h1>政治団体設立</h1>

    <!-- 政治団体資金報告書表紙編集=設立時情報 -->
    <EditViewV05Youshiki01 @send-seijidantai-master-entity-interface="recieveSeijidantaiMasterEntityInterface">
    </EditViewV05Youshiki01>

    <div class="footer">
        <button class="footer-button left-space" @click="onPreviewIdoutodoke">プレビュー(異動届紙形式)</button>
        <button class="footer-button left-space" @click="onPreviewBalancesheet">プレビュー(資金報告書紙形式)</button>
        <button class="footer-button left-space" @click="onPreviewDantaiKiyaku">プレビュー(政治団体規約)</button>
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
