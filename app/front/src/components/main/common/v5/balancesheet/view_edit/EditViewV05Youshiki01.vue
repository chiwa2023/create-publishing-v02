<script setup lang="ts">
import {
    InputAccessDto,
    InputAddressDto,
    InputOrgNameDto,
    InputPref,
    MessageConstants,
    MessageView,
    SeijidantaiDantaiKbnConstants,
    ViewInputAccess,
    ViewInputAddress,
    ViewInputOrgName,
    type InputAccessDtoInterface,
    type InputAddressDtoInterface,
    type InputOrgNameDtoInterface,
    type SelectOptionStringDtoInterface
} from 'seijishikin-jp-normalize_common-tool';
import { computed, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import {
    ShuushiDocV5KatsudouKuikiConstants,
    ShuushiDocV5ShikinKanridantaiUmuConstants
} from 'seijishikin-jp-normalize';
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../../../entity/seijidantaiMasterEntity';
import InputSekininsha from '../../../establish/InputSekininsha.vue';
import InputTantousha from '../../../establish/InputTantousha.vue';
import { InputSekininshaDto, type InputSekininshaDtoInterface } from '../../../../dto/establish/inputSekininshaDto';
import { InputTantoushaDto, type InputTantoushaDtoInterface } from '../../../../dto/establish/inputTantoushaDto';
import inputSelectDisplayBold from '../../../establish/inputSelectDisplayBold';
import SelectPoliticalOrgnizationKbn from '../../../establish/SelectPoliticalOrgnizationKbn.vue';
import type { SelectSeijidantaiKbnDtoInterface } from '../../../../dto/establish/selectSeijidantaiKbnDto';
import applySelectSeijidantaiKbn from './applySelectSeijidantaiKbn';
import EditYoushiki01DietAndFunds from './EditYoushiki01DietAndFunds.vue';
import EditYoushiki01Kiyaku from './EditYoushiki01Kiyaku.vue';

// props,emits
const props = defineProps<{ editEntity: SeijidantaiMasterEntityInterface }>();
const emits = defineEmits(["sendCancelSeijidantaiMasterEntity", "sendSeijidantaiMasterEntityInterface"]);

// よく使う定数
const BLANK: string = "";
const INIT_BOOLEAN: boolean = false;
const MESS_PAGE_NAME: string = "政治団体新規設立";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// 編集Dto
const editEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

// 新規か編集かは政治団体関連者コードが存在するかどうかで決める
const isNewEstablish: ComputedRef<boolean> = computed(() => BLANK === editEntity.value.seijidantaiKanrenshaCode);

// 団体属性
const orgNameDto: Ref<InputOrgNameDtoInterface> = ref(new InputOrgNameDto());
const orgAddressDto: Ref<InputAddressDtoInterface> = ref(new InputAddressDto());
const orgAccessDto: Ref<InputAccessDtoInterface> = ref(new InputAccessDto());

// 組織員属性
const sekininshaDtoDaihyousha: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
const sekininshaDtoKaikeiSekininsha: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
const sekininshaDtoJimuTantousha1: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
const tantoushaDto2: Ref<InputTantoushaDtoInterface> = ref(new InputTantoushaDto());
const tantoushaDto3: Ref<InputTantoushaDtoInterface> = ref(new InputTantoushaDto());

let isInternalUpdating = false;

// 国会議員団体用
const isKokkaiGiinDantai1Kou: Ref<boolean> = ref(false);
const isKokkaiGiinDantai2Kou: Ref<boolean> = ref(false);

// 政治団体の目的編集フラグ
const disablePurposeEdit: Ref<boolean> = ref(true);

function reflectPropsToState(source: SeijidantaiMasterEntityInterface) {
    if (!source) {
        return;
    }
    isInternalUpdating = true;

    // editEntityにプロパティを反映
    Object.assign(editEntity.value, structuredClone(toRaw(source)));

    // 団体属性
    orgNameDto.value.orgName = source.dantaiName01 || BLANK;
    orgNameDto.value.orgNameKana = source.dantaiNameKana || BLANK;
    orgAddressDto.value.addressPostal = source.jimushoJusho || BLANK;
    orgAddressDto.value.addressBuilding = source.jimushoJushoTatemono || BLANK;

    // 住所
    orgAddressDto.value.postalcode1 = source.jimushoPostalcode1;
    orgAddressDto.value.postalcode2 = source.jimushoPostalcode2;
    orgAddressDto.value.addressAll = source.jimushoJusho + "　" + source.jimushoJushoTatemono;

    // 連絡先
    orgAccessDto.value.phon1 = source.jimushoPhon1;
    orgAccessDto.value.phon2 = source.jimushoPhon2;
    orgAccessDto.value.phon3 = source.jimushoPhon3;

    // 代表者属性
    sekininshaDtoDaihyousha.value.personKanrenshaCode = source.daihyoushaKanrenshaCode || BLANK;
    sekininshaDtoDaihyousha.value.personNameLast = source.daihyoushaNameLast || BLANK;
    sekininshaDtoDaihyousha.value.personNameFirst = source.daihyoushaNameFirst || BLANK;
    sekininshaDtoDaihyousha.value.personNameLastKana = source.daihyoushaNameLastKana || BLANK;
    sekininshaDtoDaihyousha.value.personNameFirstKana = source.daihyoushaNameFirstKana || BLANK;
    sekininshaDtoDaihyousha.value.personJuusho = source.daihyoushaJuusho || BLANK;
    sekininshaDtoDaihyousha.value.personJuushoTatemono = source.daihyoushaJuushoTatemono || BLANK;
    sekininshaDtoDaihyousha.value.personPostalcode = source.daihyoushaPostalcode || BLANK;
    sekininshaDtoDaihyousha.value.personTelephon = source.daihyoushaTelephon || BLANK;
    sekininshaDtoDaihyousha.value.seinengappi = source.daihyoushaSeinengappi || BLANK;
    sekininshaDtoDaihyousha.value.seinengappiValueString = source.daihyoushaSeinengappiValueString || BLANK;
    sekininshaDtoDaihyousha.value.appointmentDate = source.daihyoushaAppointmentDate || BLANK;
    sekininshaDtoDaihyousha.value.appointmentDateValueString = source.daihyoushaAppointmentDateValueString || BLANK;

    // 会計責任者属性
    sekininshaDtoKaikeiSekininsha.value.personKanrenshaCode = source.kaikeiSekinnshaKanrenshaCode || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personNameLast = source.kaikeiSekinnshaNameLast || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personNameFirst = source.kaikeiSekinnshaNameFirst || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personNameLastKana = source.kaikeiSekinnshaNameLastKana || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personNameFirstKana = source.kaikeiSekinnshaNameFirstKana || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personJuusho = source.kaikeiSekinnshaJuusho || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personJuushoTatemono = source.kaikeiSekinnshaJuushoTatemono || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personPostalcode = source.kaikeiSekinnshaPostalcode || BLANK;
    sekininshaDtoKaikeiSekininsha.value.personTelephon = source.kaikeiSekinnshaTelephon || BLANK;
    sekininshaDtoKaikeiSekininsha.value.seinengappi = source.kaikeiSekinnshaSeinengappi || BLANK;
    sekininshaDtoKaikeiSekininsha.value.seinengappiValueString = source.kaikeiSekinnshaSeinengappiValueString || BLANK;
    sekininshaDtoKaikeiSekininsha.value.appointmentDate = source.kaikeiSekinnshaAppointmentDate || BLANK;
    sekininshaDtoKaikeiSekininsha.value.appointmentDateValueString = source.kaikeiSekinnshaAppointmentDateValueString || BLANK;

    // 事務担当者1属性
    sekininshaDtoJimuTantousha1.value.personKanrenshaCode = source.jimuTantousha1KanrenshaCode || BLANK;
    sekininshaDtoJimuTantousha1.value.personNameLast = source.jimuTantousha1NameLast || BLANK;
    sekininshaDtoJimuTantousha1.value.personNameFirst = source.jimuTantousha1NameFirst || BLANK;
    sekininshaDtoJimuTantousha1.value.personNameLastKana = source.jimuTantousha1NameLastKana || BLANK;
    sekininshaDtoJimuTantousha1.value.personNameFirstKana = source.jimuTantousha1NameFirstKana || BLANK;
    sekininshaDtoJimuTantousha1.value.personJuusho = source.jimuTantousha1Juusho || BLANK;
    sekininshaDtoJimuTantousha1.value.personJuushoTatemono = source.jimuTantousha1JuushoTatemono || BLANK;
    sekininshaDtoJimuTantousha1.value.personPostalcode = source.jimuTantousha1Postalcode || BLANK;
    sekininshaDtoJimuTantousha1.value.personTelephon = source.jimuTantousha1Telephon || BLANK;
    sekininshaDtoJimuTantousha1.value.seinengappi = source.jimuTantousha1Seinengappi || BLANK;
    sekininshaDtoJimuTantousha1.value.seinengappiValueString = source.jimuTantousha1SeinengappiValueString || BLANK;
    sekininshaDtoJimuTantousha1.value.appointmentDate = source.jimuTantousha1AppointmentDate || BLANK;
    sekininshaDtoJimuTantousha1.value.appointmentDateValueString = source.jimuTantousha1AppointmentDateValueString || BLANK;

    // 事務担当者2属性
    tantoushaDto2.value.personKanrenshaCode = source.jimuTantousha2KanrenshaCode || BLANK;
    tantoushaDto2.value.personNameLast = source.jimuTantousha2NameLast || BLANK;
    tantoushaDto2.value.personNameFirst = source.jimuTantousha2NameFirst || BLANK;
    if (source.jimuTantousha2Tel) {
        const parts = source.jimuTantousha2Tel.split("-");
        tantoushaDto2.value.phon1 = parts[0] || BLANK;
        tantoushaDto2.value.phon2 = parts[1] || BLANK;
        tantoushaDto2.value.phon3 = parts[2] || BLANK;
    } else {
        tantoushaDto2.value.phon1 = BLANK;
        tantoushaDto2.value.phon2 = BLANK;
        tantoushaDto2.value.phon3 = BLANK;
    }

    // 事務担当者3属性
    tantoushaDto3.value.personKanrenshaCode = source.jimuTantousha3KanrenshaCode || BLANK;
    tantoushaDto3.value.personNameLast = source.jimuTantousha3NameLast || BLANK;
    tantoushaDto3.value.personNameFirst = source.jimuTantousha3NameFirst || BLANK;
    if (source.jimuTantousha3Tel) {
        const parts = source.jimuTantousha3Tel.split("-");
        tantoushaDto3.value.phon1 = parts[0] || BLANK;
        tantoushaDto3.value.phon2 = parts[1] || BLANK;
        tantoushaDto3.value.phon3 = parts[2] || BLANK;
    } else {
        tantoushaDto3.value.phon1 = BLANK;
        tantoushaDto3.value.phon2 = BLANK;
        tantoushaDto3.value.phon3 = BLANK;
    }

    // 国会議員団体フラグ
    isKokkaiGiinDantai1Kou.value = (source.kokkaiGiinDantaiKbn === 1 || source.kokkaiGiinDantaiKbn === 3);
    isKokkaiGiinDantai2Kou.value = (source.kokkaiGiinDantaiKbn === 2 || source.kokkaiGiinDantaiKbn === 3);

    // 目的編集フラグ
    if (source.dantaiPurpose) {
        disablePurposeEdit.value = false;
    }

    isInternalUpdating = false;
}

watch(
    () => props.editEntity,
    (newVal) => {
        if (newVal) {
            reflectPropsToState(newVal);
        }
    },
    { immediate: true, deep: true }
);

watch(editEntity, () => {
    if (isInternalUpdating) return;
    emits("sendSeijidantaiMasterEntityInterface", editEntity.value, orgNameDto.value, orgAddressDto.value, orgAccessDto.value);
}, { deep: true });

// 団体属性
watch(orgNameDto, () => {
    if (isInternalUpdating) return;
    editEntity.value.dantaiName01 = orgNameDto.value.orgName;
    editEntity.value.dantaiNameKana = orgNameDto.value.orgNameKana;
}, { deep: true });
watch(orgAddressDto, () => {
    if (isInternalUpdating) return;
    editEntity.value.jimushoJusho = orgAddressDto.value.addressPostal + orgAddressDto.value.addressBlock;
    editEntity.value.jimushoJushoTatemono = orgAddressDto.value.addressBuilding;
}, { deep: true });
watch(orgAccessDto, () => {
    // 電話番号
    editEntity.value.jimushoPhon1 = orgAccessDto.value.phon1;
    editEntity.value.jimushoPhon2 = orgAccessDto.value.phon2;
    editEntity.value.jimushoPhon3 = orgAccessDto.value.phon3;
}, { deep: true });

// 組織員属性
watch(sekininshaDtoDaihyousha, () => {
    if (isInternalUpdating) return;
    editEntity.value.daihyoushaNameLastKana = sekininshaDtoDaihyousha.value.personNameLastKana;
    editEntity.value.daihyoushaNameFirstKana = sekininshaDtoDaihyousha.value.personNameFirstKana;
    editEntity.value.daihyoushaNameLast = sekininshaDtoDaihyousha.value.personNameLast;
    editEntity.value.daihyoushaNameFirst = sekininshaDtoDaihyousha.value.personNameFirst;
    editEntity.value.daihyoushaJuusho = sekininshaDtoDaihyousha.value.personJuusho;
    editEntity.value.daihyoushaJuushoTatemono = sekininshaDtoDaihyousha.value.personJuushoTatemono;
    editEntity.value.daihyoushaPostalcode = sekininshaDtoDaihyousha.value.personPostalcode;
    editEntity.value.daihyoushaTelephon = sekininshaDtoDaihyousha.value.personTelephon;
    editEntity.value.daihyoushaSeinengappi = sekininshaDtoDaihyousha.value.seinengappi;
    editEntity.value.daihyoushaSeinengappiValueString = sekininshaDtoDaihyousha.value.seinengappiValueString;
    editEntity.value.daihyoushaAppointmentDate = sekininshaDtoDaihyousha.value.appointmentDate;
    editEntity.value.daihyoushaAppointmentDateValueString = sekininshaDtoDaihyousha.value.appointmentDateValueString;
}, { deep: true });
watch(sekininshaDtoKaikeiSekininsha, () => {
    if (isInternalUpdating) return;
    editEntity.value.kaikeiSekinnshaNameLastKana = sekininshaDtoKaikeiSekininsha.value.personNameLastKana;
    editEntity.value.kaikeiSekinnshaNameFirstKana = sekininshaDtoKaikeiSekininsha.value.personNameFirstKana;
    editEntity.value.kaikeiSekinnshaNameLast = sekininshaDtoKaikeiSekininsha.value.personNameLast;
    editEntity.value.kaikeiSekinnshaNameFirst = sekininshaDtoKaikeiSekininsha.value.personNameFirst;
    editEntity.value.kaikeiSekinnshaJuusho = sekininshaDtoKaikeiSekininsha.value.personJuusho;
    editEntity.value.kaikeiSekinnshaJuushoTatemono = sekininshaDtoKaikeiSekininsha.value.personJuushoTatemono;
    editEntity.value.kaikeiSekinnshaPostalcode = sekininshaDtoKaikeiSekininsha.value.personPostalcode;
    editEntity.value.kaikeiSekinnshaTelephon = sekininshaDtoKaikeiSekininsha.value.personTelephon;
    editEntity.value.kaikeiSekinnshaSeinengappi = sekininshaDtoKaikeiSekininsha.value.seinengappi;
    editEntity.value.kaikeiSekinnshaSeinengappiValueString = sekininshaDtoKaikeiSekininsha.value.seinengappiValueString;
    editEntity.value.kaikeiSekinnshaAppointmentDate = sekininshaDtoKaikeiSekininsha.value.appointmentDate;
    editEntity.value.kaikeiSekinnshaAppointmentDateValueString = sekininshaDtoKaikeiSekininsha.value.appointmentDateValueString;
}, { deep: true });
watch(sekininshaDtoJimuTantousha1, () => {
    if (isInternalUpdating) return;
    editEntity.value.jimuTantousha1NameLastKana = sekininshaDtoJimuTantousha1.value.personNameLastKana;
    editEntity.value.jimuTantousha1NameFirstKana = sekininshaDtoJimuTantousha1.value.personNameFirstKana;
    editEntity.value.jimuTantousha1NameLast = sekininshaDtoJimuTantousha1.value.personNameLast;
    editEntity.value.jimuTantousha1NameFirst = sekininshaDtoJimuTantousha1.value.personNameFirst;
    editEntity.value.jimuTantousha1Juusho = sekininshaDtoJimuTantousha1.value.personJuusho;
    editEntity.value.jimuTantousha1JuushoTatemono = sekininshaDtoJimuTantousha1.value.personJuushoTatemono;
    editEntity.value.jimuTantousha1Postalcode = sekininshaDtoJimuTantousha1.value.personPostalcode;
    editEntity.value.jimuTantousha1Telephon = sekininshaDtoJimuTantousha1.value.personTelephon;
    editEntity.value.jimuTantousha1Seinengappi = sekininshaDtoJimuTantousha1.value.seinengappi;
    editEntity.value.jimuTantousha1SeinengappiValueString = sekininshaDtoJimuTantousha1.value.seinengappiValueString;
    editEntity.value.jimuTantousha1AppointmentDate = sekininshaDtoJimuTantousha1.value.appointmentDate;
    editEntity.value.jimuTantousha1AppointmentDateValueString = sekininshaDtoJimuTantousha1.value.appointmentDateValueString;
}, { deep: true });

watch(tantoushaDto2, () => {
    if (isInternalUpdating) return;
    editEntity.value.jimuTantousha2NameLast = tantoushaDto2.value.personNameLast;
    editEntity.value.jimuTantousha2NameFirst = tantoushaDto2.value.personNameFirst;
    editEntity.value.jimuTantousha2Tel = tantoushaDto2.value.phon1 + "-" + tantoushaDto2.value.phon2 + "-" + tantoushaDto2.value.phon3;
}, { deep: true });
watch(tantoushaDto3, () => {
    if (isInternalUpdating) return;
    editEntity.value.jimuTantousha3NameLast = tantoushaDto3.value.personNameLast;
    editEntity.value.jimuTantousha3NameFirst = tantoushaDto3.value.personNameFirst;
    editEntity.value.jimuTantousha3Tel = tantoushaDto3.value.phon1 + "-" + tantoushaDto3.value.phon2 + "-" + tantoushaDto3.value.phon3;
}, { deep: true });

/** 一括入力未使用 */
const isUseInput: Ref<boolean> = ref(false);
const isVisibleSeijidantaiKbn: Ref<boolean> = ref(false);

/**
 * 政治団体区分指定コンポーネント表示
 */
function onSelectSeijidantaiKbn() {
    // 団体区分によってはで団体代表者本人情報が必要
    if (BLANK === sekininshaDtoDaihyousha.value.personKanrenshaCode) {
        infoLevel.value = MessageConstants.LEVEL_WARNING;
        message.value = "団体代表者を先に設定してください";
        messageType.value = MessageConstants.VIEW_OK;
        return;
    }

    isVisibleSeijidantaiKbn.value = true;
}

/**
 * 政治団体区分指定検索キャンセル
 */
function recieveCancelSelectSeijidantaiKbn() {
    isVisibleSeijidantaiKbn.value = false;
}

function recieveSelectSeijidantaiKbnInterface(sendDto: SelectSeijidantaiKbnDtoInterface) {
    const result = applySelectSeijidantaiKbn(editEntity.value, sendDto);
    disablePurposeEdit.value = result.disablePurposeEdit;
    isVisibleSeijidantaiKbn.value = false;
}

function recieveSubmit() {
    infoLevel.value = 0;
    messageType.value = 0;
    caller.value = INIT_CALLER;
}

function recieveSekininshaDaihyousha(dto: InputSekininshaDtoInterface) {
    sekininshaDtoDaihyousha.value = structuredClone(toRaw(dto));
    editEntity.value.daihyoushaKanrenshaCode = sekininshaDtoDaihyousha.value.personKanrenshaCode;
    editEntity.value.daihyoushaNameFirst = sekininshaDtoDaihyousha.value.personNameFirst;
    editEntity.value.daihyoushaNameFirstKana = sekininshaDtoDaihyousha.value.personNameFirstKana;
    editEntity.value.daihyoushaNameLast = sekininshaDtoDaihyousha.value.personNameLast;
    editEntity.value.daihyoushaNameLastKana = sekininshaDtoDaihyousha.value.personNameLastKana;
    editEntity.value.daihyoushaJuusho = sekininshaDtoDaihyousha.value.personJuusho;
    editEntity.value.daihyoushaJuushoTatemono = sekininshaDtoDaihyousha.value.personJuushoTatemono;
    editEntity.value.daihyoushaPostalcode = sekininshaDtoDaihyousha.value.personPostalcode;
    editEntity.value.daihyoushaTelephon = sekininshaDtoDaihyousha.value.personTelephon;
    editEntity.value.daihyoushaSeinengappi = sekininshaDtoDaihyousha.value.seinengappi;
    editEntity.value.daihyoushaSeinengappiValueString = sekininshaDtoDaihyousha.value.seinengappiValueString;
    editEntity.value.daihyoushaAppointmentDate = sekininshaDtoDaihyousha.value.appointmentDate;
    editEntity.value.daihyoushaAppointmentDateValueString = sekininshaDtoDaihyousha.value.appointmentDateValueString;
}

function recieveSekininshaKaikeiSekinsha(dto: InputSekininshaDtoInterface) {
    sekininshaDtoKaikeiSekininsha.value = structuredClone(toRaw(dto));
    editEntity.value.kaikeiSekinnshaKanrenshaCode = sekininshaDtoKaikeiSekininsha.value.personKanrenshaCode;
    editEntity.value.kaikeiSekinnshaNameFirst = sekininshaDtoKaikeiSekininsha.value.personNameFirst;
    editEntity.value.kaikeiSekinnshaNameFirstKana = sekininshaDtoKaikeiSekininsha.value.personNameFirstKana;
    editEntity.value.kaikeiSekinnshaNameLast = sekininshaDtoKaikeiSekininsha.value.personNameLast;
    editEntity.value.kaikeiSekinnshaNameLastKana = sekininshaDtoKaikeiSekininsha.value.personNameLastKana;
    editEntity.value.kaikeiSekinnshaJuusho = sekininshaDtoKaikeiSekininsha.value.personJuusho;
    editEntity.value.kaikeiSekinnshaJuushoTatemono = sekininshaDtoKaikeiSekininsha.value.personJuushoTatemono;
    editEntity.value.kaikeiSekinnshaPostalcode = sekininshaDtoKaikeiSekininsha.value.personPostalcode;
    editEntity.value.kaikeiSekinnshaTelephon = sekininshaDtoKaikeiSekininsha.value.personTelephon;
    editEntity.value.kaikeiSekinnshaSeinengappi = sekininshaDtoKaikeiSekininsha.value.seinengappi;
    editEntity.value.kaikeiSekinnshaSeinengappiValueString = sekininshaDtoKaikeiSekininsha.value.seinengappiValueString;
    editEntity.value.kaikeiSekinnshaAppointmentDate = sekininshaDtoKaikeiSekininsha.value.appointmentDate;
    editEntity.value.kaikeiSekinnshaAppointmentDateValueString = sekininshaDtoKaikeiSekininsha.value.appointmentDateValueString;
}

function recieveSekininshaJimuTantousha1(dto: InputSekininshaDtoInterface) {
    sekininshaDtoJimuTantousha1.value = structuredClone(toRaw(dto));
    editEntity.value.jimuTantousha1KanrenshaCode = sekininshaDtoJimuTantousha1.value.personKanrenshaCode;
    editEntity.value.jimuTantousha1NameFirst = sekininshaDtoJimuTantousha1.value.personNameFirst;
    editEntity.value.jimuTantousha1NameFirstKana = sekininshaDtoJimuTantousha1.value.personNameFirstKana;
    editEntity.value.jimuTantousha1NameLast = sekininshaDtoJimuTantousha1.value.personNameLast;
    editEntity.value.jimuTantousha1NameLastKana = sekininshaDtoJimuTantousha1.value.personNameLastKana;
    editEntity.value.jimuTantousha1Juusho = sekininshaDtoJimuTantousha1.value.personJuusho;
    editEntity.value.jimuTantousha1JuushoTatemono = sekininshaDtoJimuTantousha1.value.personJuushoTatemono;
    editEntity.value.jimuTantousha1Postalcode = sekininshaDtoJimuTantousha1.value.personPostalcode;
    editEntity.value.jimuTantousha1Telephon = sekininshaDtoJimuTantousha1.value.personTelephon;
    editEntity.value.jimuTantousha1Seinengappi = sekininshaDtoJimuTantousha1.value.seinengappi;
    editEntity.value.jimuTantousha1SeinengappiValueString = sekininshaDtoJimuTantousha1.value.seinengappiValueString;
    editEntity.value.jimuTantousha1AppointmentDate = sekininshaDtoJimuTantousha1.value.appointmentDate;
    editEntity.value.jimuTantousha1AppointmentDateValueString = sekininshaDtoJimuTantousha1.value.appointmentDateValueString;
}

function recieveTantousha2(dto: InputTantoushaDtoInterface) {
    tantoushaDto2.value = structuredClone(toRaw(dto));
}
function recieveTantousha3(dto: InputTantoushaDtoInterface) {
    tantoushaDto3.value = structuredClone(toRaw(dto));
}

function onChange19Jou7Kou() {
    editEntity.value.kokkaiGiinDantaiKbn = 0;
    if (isKokkaiGiinDantai1Kou.value) {
        editEntity.value.kokkaiGiinDantaiKbn = editEntity.value.kokkaiGiinDantaiKbn + 1;
    }
    if (isKokkaiGiinDantai2Kou.value) {
        editEntity.value.kokkaiGiinDantaiKbn = editEntity.value.kokkaiGiinDantaiKbn + 2;
    }
}

function recievePrefCode(dto: SelectOptionStringDtoInterface) {
    dto.value = "12";
    dto.text = "千葉県";
    editEntity.value.submissionPrefCode = dto.value;
    editEntity.value.submissionPrefName = dto.text;
}

let onceShibuAlert: boolean = INIT_BOOLEAN;
function alertHasShibu() {
    // 新規かつページ表示中1回のみ支部有無について警告する
    if (!onceShibuAlert && isNewEstablish.value) {
        message.value = "団体新規設立時には基本的には『有』になりません。(他既存団体を支部化する申請を同時にする場合など特殊な事情を除く)";
        infoLevel.value = MessageConstants.LEVEL_WARNING;
        messageType.value = MessageConstants.VIEW_OK;
        onceShibuAlert = true;
    }
}
</script>

<template>
    <!-- 政治団体コード -->
    <div class="one-line">
        <div class="left-area">
            関連者政治団体コード
        </div>
        <div class="right-area">
            <input type="text" :disabled="true" v-model="editEntity.seijidantaiKanrenshaCode">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            政治団体コード
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.poliOrgNo">
        </div>
    </div>

    <!-- 申請日 -->
    <div class="one-line">
        <div class="left-area">
            申請日
        </div>
        <div class="right-area">
            <input type="date" v-model="editEntity.petitionDateValueString">
        </div>
    </div>

    <!-- 政治団体名称 -->
    <ViewInputOrgName :edit-dto="orgNameDto"></ViewInputOrgName>

    <!-- 政治団体住所入力 -->
    <ViewInputAddress :edit-dto="orgAddressDto"></ViewInputAddress>

    <!-- 政治団体連絡先入力 -->
    <ViewInputAccess :edit-dto="orgAccessDto"></ViewInputAccess>

    <!-- 関連者 -->
    <h3>団体代表者</h3>
    <InputSekininsha :edit-dto="sekininshaDtoDaihyousha" @send-sekininsha-interface="recieveSekininshaDaihyousha">
    </InputSekininsha>

    <h3>会計責任者</h3>
    <InputSekininsha :edit-dto="sekininshaDtoKaikeiSekininsha"
        @send-sekininsha-interface="recieveSekininshaKaikeiSekinsha"></InputSekininsha>

    <h3>会計責任者代行</h3>
    <InputSekininsha :edit-dto="sekininshaDtoJimuTantousha1"
        @send-sekininsha-interface="recieveSekininshaJimuTantousha1"></InputSekininsha>

    <h3>事務担当者2</h3>
    <InputTantousha :edit-dto="tantoushaDto2" @send-tantousha-interface="recieveTantousha2"></InputTantousha>

    <h3>事務担当者3</h3>
    <InputTantousha :edit-dto="tantoushaDto3" @send-tantousha-interface="recieveTantousha3"></InputTantousha>

    <!-- 政治団体区分 -->
    <h3>政治団体区分</h3>
    <div class="one-line">
        <div class="left-area">
            一括入力補助
        </div>
        <div class="right-area">
            <button @click="onSelectSeijidantaiKbn">政治団体区分関係一括処理(推奨)</button> <input type="checkbox" class="left-space "
                v-model="isUseInput">一括処理以外の手動編集を有効にする<br>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            設立日
        </div>
        <div class="right-area">
            <input type="date" v-model="editEntity.establishDateValueString" :disabled="!isNewEstablish">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            提出先
        </div>
        <div class="right-area">
            <InputPref :lg-code="editEntity.submissionPrefCode" @send-pref-code="recievePrefCode"></InputPref><span
                class="left-space">選挙管理員会</span>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            政治団体の区分
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="radio" v-model="editEntity.dantaiKbn" :value=SeijidantaiDantaiKbnConstants.SEITOU
                        :disabled="!isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SEITOU)">(政党要件を満たす){{
                            SeijidantaiDantaiKbnConstants.SEITOU_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.SEITOU_SHIBU" :disabled="!isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SEITOU_SHIBU)">{{
                            SeijidantaiDantaiKbnConstants.SEITOU_SHIBU_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI" :disabled="!isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI)">{{
                            SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI_TEXT
                        }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU" :disabled="!isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU)">{{
                            SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn" :value="SeijidantaiDantaiKbnConstants.SONOTA"
                        :disabled="!isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SONOTA)">{{
                            SeijidantaiDantaiKbnConstants.SONOTA_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.SONOTA_SHIBU" :disabled="!isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SONOTA_SHIBU)">{{
                            SeijidantaiDantaiKbnConstants.SONOTA_SHIBU_TEXT }}</span><br>
                </div>
                <div>
                    <input type="checkbox" v-model="isKokkaiGiinDantai1Kou" :disabled="!isUseInput"
                        @change="onChange19Jou7Kou"><span
                        :class="inputSelectDisplayBold(isKokkaiGiinDantai1Kou)">政治資金規正法第19条の7第1項第1号に係る国会議員関係政治団体</span><br>
                    <input type="checkbox" v-model="isKokkaiGiinDantai2Kou" :disabled="!isUseInput"
                        @change="onChange19Jou7Kou"><span
                        :class="inputSelectDisplayBold(isKokkaiGiinDantai2Kou)">政治資金規正法第19条の7第1項第2号に係る国会議員関係政治団体</span><br>
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            活動区域
        </div>
        <div class="right-area">
            <input type="radio" v-model="editEntity.katsudouKuikiKbn"
                :value="ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF" :disabled="!isUseInput">{{
                    ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF_TEXT }}
            <input type="radio" v-model="editEntity.katsudouKuikiKbn"
                :value="ShuushiDocV5KatsudouKuikiConstants.DOUITSU" :disabled="!isUseInput">{{
                    ShuushiDocV5KatsudouKuikiConstants.DOUITSU_TEXT }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            資金管理団体の有無
        </div>
        <div class="right-area">
            <input type="radio" v-model="editEntity.umuShikinKanrenDantai"
                :value="ShuushiDocV5ShikinKanridantaiUmuConstants.ARI" :disabled="!isUseInput">有 <span
                class="left-space"><input type="radio" v-model="editEntity.umuShikinKanrenDantai"
                    :value="ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI" :disabled="!isUseInput">無</span>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            支部の有無
        </div>
        <div class="right-area">
            <input type="checkbox" v-model="editEntity.umuHaveShibu" @click="alertHasShibu">有
        </div>
    </div>

    <!-- 資金管理団体および国会議員関係政治団体詳細 -->
    <EditYoushiki01DietAndFunds :edit-entity="editEntity" :is-use-input="!isUseInput">
    </EditYoushiki01DietAndFunds>

    <!-- 団体規約 -->
    <EditYoushiki01Kiyaku :edit-entity="editEntity" :disable-purpose-edit="disablePurposeEdit"
        :is-use-input="!isUseInput">
    </EditYoushiki01Kiyaku>

    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

    <!-- 政治団体区分指定コンポーネント -->
    <div v-if="isVisibleSeijidantaiKbn" class="overBackground"></div>
    <div v-if="isVisibleSeijidantaiKbn" class="overComponent">
        <SelectPoliticalOrgnizationKbn :edit-entity="editEntity"
            @send-cancel-select-political-organization-kbn="recieveCancelSelectSeijidantaiKbn"
            @send-select-political-organization-kbn-interface="recieveSelectSeijidantaiKbnInterface">
        </SelectPoliticalOrgnizationKbn>
    </div>
</template>
<style scoped></style>
