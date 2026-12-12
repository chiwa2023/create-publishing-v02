<script setup lang="ts">
import { InputPersonName, InputPersonNameDto, KanrenshaPersonDto, KanrenshaPersonMasterEntity, SearchKanrenshaPerson, type InputPersonNameDtoInterface, type KanrenshaPersonDtoInterface, type KanrenshaPersonMasterEntityInterface } from 'seijishikin-jp-normalize_common-tool';
import { computed, onMounted, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { InputSekininshaDto, type InputSekininshaDtoInterface } from '../../dto/establish/inputSekininshaDto';

// props,emit
const props = defineProps<{ editDto: InputSekininshaDtoInterface }>();
const emits = defineEmits(["sendSekininshaInterface"]);

// よく使う定数
// const BLANK: string = "";
// const INIT_NUMBER: number = 0;
const INIT_BOOLEAN: boolean = false;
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

const sekininshaDto: ComputedRef<InputSekininshaDtoInterface> = computed(() => props.editDto);

const isPersonSearch: Ref<boolean> = ref(INIT_BOOLEAN);

function onPersonSearch() {
    isPersonSearch.value = true;
}


const masterEntity: Ref<KanrenshaPersonMasterEntityInterface> = ref(new KanrenshaPersonMasterEntity());
function recievePersonInterface(selectedEntity: KanrenshaPersonMasterEntityInterface) {
    // TODO 選択された関連者から全データを取り直し

    const editPersonDto: Ref<KanrenshaPersonDtoInterface> = ref(new KanrenshaPersonDto());
    editPersonDto.value.personKanrenshaCode = "1-234abcd";

    editPersonDto.value.inputAddressDto.postalcode1 = "123";
    editPersonDto.value.inputAddressDto.postalcode2 = "4567";
    editPersonDto.value.inputAccessDto.phon1 = "098";
    editPersonDto.value.inputAccessDto.phon2 = "7654";
    editPersonDto.value.inputAccessDto.phon3 = "3210";
    editPersonDto.value.inputAddressDto.addressPostal = "和歌山県架空市湖畔町";
    editPersonDto.value.inputAddressDto.addressBlock = "105番地";
    editPersonDto.value.inputAddressDto.addressBuilding = "三角ビル999";
    editPersonDto.value.inputPersonNameDto.lastName = "責任者";
    editPersonDto.value.inputPersonNameDto.middleName = "ミカエル";
    editPersonDto.value.inputPersonNameDto.firstName = "太郎";
    editPersonDto.value.inputPersonNameDto.lastNameKana = "せきにんしゃ";
    editPersonDto.value.inputPersonNameDto.middleNameKana = "みかえる";
    editPersonDto.value.inputPersonNameDto.firstNameKana = "たろう";

    // 関連者コード
    sekininshaDto.value.personKanrenshaCode = editPersonDto.value.personKanrenshaCode;
    // 郵便番号
    sekininshaDto.value.personPostalcode =
        editPersonDto.value.inputAddressDto.postalcode1 + "-" + editPersonDto.value.inputAddressDto.postalcode1;
    // 電話番号
    sekininshaDto.value.personTelephon =
        editPersonDto.value.inputAccessDto.phon1 + editPersonDto.value.inputAccessDto.phon2 + editPersonDto.value.inputAccessDto.phon3;
    // 住所
    sekininshaDto.value.personJuusho =
        editPersonDto.value.inputAddressDto.addressPostal + editPersonDto.value.inputAddressDto.addressBlock;
    // 住所建物
    sekininshaDto.value.personJuushoTatemono =
        editPersonDto.value.inputAddressDto.addressBuilding;

    // 名前
    sekininshaDto.value.personNameLast =
        editPersonDto.value.inputPersonNameDto.lastName;
    sekininshaDto.value.personNameFirst =
        editPersonDto.value.inputPersonNameDto.middleName + editPersonDto.value.inputPersonNameDto.firstName;

    // 名前かな
    sekininshaDto.value.personNameLastKana =
        editPersonDto.value.inputPersonNameDto.lastNameKana;
    sekininshaDto.value.personNameFirstKana =
        editPersonDto.value.inputPersonNameDto.middleNameKana + editPersonDto.value.inputPersonNameDto.firstNameKana;

    emits("sendSekininshaInterface", sekininshaDto.value);

    isPersonSearch.value = false;
}

function recieveCancelPerson() {
    isPersonSearch.value = false;
}

</script>
<template>

    <div class="one-line">
        <div class="left-area">
            関連者コード
        </div>
        <div class="right-area">
            <!-- TODO 起動関数をonPersonSearchに変更 -->
            <input type="text" v-model="sekininshaDto.personKanrenshaCode" class="code-input" disabled="true"> <button
                class="left-space" @click="recievePersonInterface(masterEntity)">編集</button>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            氏名
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="text" v-model="sekininshaDto.personNameLastKana" class="name-input" disabled="true">
                    <input type="text" v-model="sekininshaDto.personNameFirstKana" class="name-input left-space"
                        disabled="true">
                </div>
                <div>
                    <input type="text" v-model="sekininshaDto.personNameLast" class="name-input" disabled="true"> <input
                        type="text" v-model="sekininshaDto.personNameFirst" class="name-input left-space"
                        disabled="true">
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            住所
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="text" v-model="sekininshaDto.personPostalcode" class="name-input" disabled="true"><span
                        class="left-space">(郵便番号)</span>
                </div>
                <div>
                    <input type="text" v-model="sekininshaDto.personJuusho" class="name-input" disabled="true"> <input
                        type="text" v-model="sekininshaDto.personJuushoTatemono" class="name-input left-space"
                        disabled="true">
                </div>
                <div>
                    <input type="text" v-model="sekininshaDto.personTelephon" class="name-input" disabled="true"><span
                        class="left-space">(電話番号)</span>
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            生年月日
        </div>
        <div class="right-area">
            <input type="date" v-model="sekininshaDto.seinengappiValueString">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            選任月日
        </div>
        <div class="right-area">
            <input type="date" v-model="sekininshaDto.appointmentDateValueString">
        </div>
    </div>

    <!-- 関連者個人検索 -->
    <div v-if="isPersonSearch" class="overBackground"></div>
    <div v-if="isPersonSearch" class="overComponent">
        <SearchKanrenshaPerson :is-raise-commponet="true" @send-cancel-person="recieveCancelPerson"
            @send-person-interface="recievePersonInterface"></SearchKanrenshaPerson>
    </div>

</template>
<style scoped></style>
