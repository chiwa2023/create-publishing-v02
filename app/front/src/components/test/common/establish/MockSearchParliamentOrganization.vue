<script setup lang="ts">
import { computed, ref, watch, type ComputedRef, type Ref } from 'vue';
import { MessageConstants, SelectOptionStringDto, type SelectOptionStringDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { ShuushiDocV5KokkaiGiinShubestuConstants } from 'seijishikin-jp-normalize';
import { ParliamentOrganizationDto, type ParliamentOrganizationDtoInterface } from '../../../main/dto/establish/parliamentOrganizationDto';

const props = defineProps<{ isDigit5: boolean, isCity: boolean }>();
const emits = defineEmits(["sendCancelParliamentOrganization", "sendParliamentOrganizationInterface"]);

// よく使う定数
const BLANK: string = "";
// const INIT_NUMBER: number = 0;
// const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "地方自治体コード入力モーダル";
const INIT_CALLER: string = "no branch";

// メッセージボックス表示定数
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

const lgCodeEdit: Ref<string> = ref(BLANK);;

const selectedPref: Ref<string> = ref(BLANK);
const selectedCity: Ref<string> = ref(BLANK);

const prefOptions: Ref<SelectOptionStringDtoInterface[]> = ref([]);
const cityOptions: Ref<SelectOptionStringDtoInterface[]> = ref([]);

const isLocal: ComputedRef<boolean> = computed(() => giinTypeLocal === giinType.value);

const giinTypeLocal: number = 3;
const giinType: Ref<number> = ref(giinTypeLocal);

// watch(props, () => {
// lgCodeEdit.value = props.lgCode;
// });

const digitlgcode: ComputedRef<number> = computed(() => {
    if (props.isDigit5) {
        return 5;
    } else {
        return 6;
    }
});

function onPrefSearch() {
    if(!props.isCity){
        prefOptions.value.push(createDto("00", "全国区"));
    }

    // TODO 県名検索
    prefOptions.value.push(createDto("01", "北海道"));
    prefOptions.value.push(createDto("13", "東京都"));
}


function searchCity() {

    // 地名検索
    cityOptions.value.splice(0);
    cityOptions.value.push(createDto("123456", "架空市"));
    cityOptions.value.push(createDto("234567", "実在市"));
}


function createDto(value: string, text: string): SelectOptionStringDtoInterface {
    const dto: SelectOptionStringDtoInterface = new SelectOptionStringDto();
    dto.value = value;
    dto.text = text;
    return dto;
}



function onChangePref() {
    lgCodeEdit.value = selectedPref.value;

    // 必要に応じて地方を検索
    searchCity();
}

function onDirectInput() {

    // 県名がセットできる場合はセット
    if (lgCodeEdit.value.length >= 2) {
        const lgCodePref = lgCodeEdit.value.substring(0, 2);
        if (selectedPref.value !== lgCodePref) {
            const selectDto: SelectOptionStringDtoInterface | undefined =
                prefOptions.value.filter((d) => d.value == lgCodeEdit.value)[0];
            if (undefined !== selectDto) {
                selectedPref.value = lgCodeEdit.value;
                searchCity();
            }
        }
    }

    // 該当の地方自治体コードがあれば設定
    if (lgCodeEdit.value.length === digitlgcode.value) {

        const selectDto: SelectOptionStringDtoInterface | undefined =
            cityOptions.value.filter((d) => d.value == lgCodeEdit.value)[0];
        if (selectDto !== undefined) {
            selectedCity.value = lgCodeEdit.value;
        }
    }

    if (lgCodeEdit.value === null || lgCodeEdit.value === undefined || lgCodeEdit.value === BLANK) {
        selectedPref.value = BLANK;
        selectedCity.value = BLANK;
    }

    // // 値が正であれ誤であれ、値そのものは常に同期する
    // doEmit(lgCodeEdit.value, text)
}

function onClickPart() {
    if (prefOptions.value.length < 1) {
        onPrefSearch();
    }
}

// emit送信専用
// function doEmit(value: string, text: string) {

//     const optionDto: SelectOptionStringDtoInterface = new SelectOptionStringDto();
//     optionDto.value = value;
//     optionDto.text = text;
//     // emits("sendLgCode", optionDto);
// }


function onCancel() {
    emits("sendCancelParliamentOrganization");
}

function onSave() {
    const dto: ParliamentOrganizationDtoInterface = new ParliamentOrganizationDto();
    dto.giinShubetsu = giinType.value;
    dto.prefCode = selectedPref.value;
    const pref: SelectOptionStringDtoInterface | undefined = prefOptions.value.filter((e) => selectedPref.value == e.value)[0];
    if (undefined !== pref) {
        dto.prefName = pref.text;
    }
    if (props.isCity) {
        dto.localGovCode = selectedCity.value;
        const lgGov: SelectOptionStringDtoInterface | undefined = cityOptions.value.filter((e) => selectedCity.value == e.value)[0];
        if (undefined !== pref) {
            dto.localGovName = lgGov.text;
        }
    }
    emits("sendParliamentOrganizationInterface", dto);
}

function recieveSubmit() {
    // メッセージ表示後の分岐はない

    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

</script>
<template>
    <h3>議会指定</h3><br>

    <div class="one-line">
        <div class="left-area">
            議会
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <span v-if="!props.isCity">
                        <input type="radio" v-model="giinType"
                            :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                                ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT }}
                        <input type="radio" v-model="giinType" :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN"
                            class="left-space">{{
                                ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT }}
                    </span>
                    <span v-if="props.isCity">
                        <input type="radio" v-model="giinType" :value="giinTypeLocal">地方議会
                    </span>
                </div>
                <div>
                    議会のある地方自治体名
                    <input v-model="lgCodeEdit" type="text" class="short-input" :maxlength="digitlgcode"
                        @input="onDirectInput" @click="onClickPart">
                    <select v-model="selectedPref" class="left-space" @change="onChangePref" @click="onClickPart">
                        <option v-for="dto in prefOptions" :value="dto.value">{{ dto.text }}</option>
                    </select>
                    <select v-model="selectedCity" v-if="props.isCity" class="left-space" @click="onClickPart">
                        <option v-for="dto in cityOptions" :value="dto.value">{{ dto.text }}</option>
                    </select>
                </div>
            </div>
        </div>
    </div>

    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

</template>
<style scoped></style>
