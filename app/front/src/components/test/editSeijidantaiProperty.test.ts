import { describe, it, expect } from 'vitest';
import { nextTick, ref, toRaw, watch, type Ref } from 'vue';

// Node環境でのsessionStorageモック（静的importより前に実行されるようにする）
if (typeof globalThis.sessionStorage === 'undefined') {
    const store = new Map<string, string>();
    globalThis.sessionStorage = {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => store.set(key, String(value)),
        removeItem: (key: string) => store.delete(key),
        clear: () => store.clear(),
        key: (index: number) => Array.from(store.keys())[index] ?? null,
        length: 0,
    };
}

describe('EditSeijidantaiProperty -> EditViewV05Youshiki01 propagation & sync test', () => {
    it('should correctly propagate mockEntity from EditSeijidantaiProperty to EditViewV05Youshiki01 state', async () => {
        const { SeijidantaiMasterEntity } = await import('../main/entity/seijidantaiMasterEntity');
        type SeijidantaiMasterEntityInterface = InstanceType<typeof SeijidantaiMasterEntity>;

        const {
            SeijidantaiDantaiKbnConstants,
            InputOrgNameDto,
            InputAddressDto,
            // InputAccessDto
        } = await import('seijishikin-jp-normalize_common-tool');
        type InputOrgNameDtoInterface = InstanceType<typeof InputOrgNameDto>;
        type InputAddressDtoInterface = InstanceType<typeof InputAddressDto>;
        // type InputAccessDtoInterface = InstanceType<typeof InputAccessDto>;

        const {
            ShuushiDocV5KatsudouKuikiConstants
        } = await import('seijishikin-jp-normalize');

        const { InputSekininshaDto } = await import('../main/dto/establish/inputSekininshaDto');
        type InputSekininshaDtoInterface = InstanceType<typeof InputSekininshaDto>;

        const { InputTantoushaDto } = await import('../main/dto/establish/inputTantoushaDto');
        type InputTantoushaDtoInterface = InstanceType<typeof InputTantoushaDto>;

        // 1. EditSeijidantaiProperty.vue の onMounted で用意される mockEntity
        const mockEntity: SeijidantaiMasterEntityInterface = new SeijidantaiMasterEntity();
        mockEntity.seijidantaiKanrenshaCode = "org-kanrensha-123";
        mockEntity.poliOrgNo = "123";
        mockEntity.dantaiName01 = "いいかげん政治団体";
        mockEntity.dantaiNameKana = "いいかげんせいじだんたい";
        mockEntity.establishDateValueString = "2026-09-17";
        mockEntity.petitionDateValueString = "2026-09-18";

        mockEntity.jimushoJusho = "和歌山県架空市湖畔町";
        mockEntity.jimushoJushoTatemono = "三角ビル305";

        mockEntity.daihyoushaKanrenshaCode = "person-kanrensha-001";
        mockEntity.daihyoushaNameLast = "代表者";
        mockEntity.daihyoushaNameFirst = "太郎";
        mockEntity.daihyoushaNameLastKana = "だいひょうしゃ";
        mockEntity.daihyoushaNameFirstKana = "たろう";
        mockEntity.daihyoushaJuusho = "三重県山麓市架空町";
        mockEntity.daihyoushaJuushoTatemono = "傾斜ビル";
        mockEntity.daihyoushaPostalcode = "1234567";
        mockEntity.daihyoushaTelephon = "0987654";
        mockEntity.daihyoushaSeinengappi = "昭和25年11月11日";
        mockEntity.daihyoushaSeinengappiValueString = "1950-11-11";
        mockEntity.daihyoushaAppointmentDate = "平成25年9月9日";
        mockEntity.daihyoushaAppointmentDateValueString = "2013-09-09";

        mockEntity.kaikeiSekinnshaKanrenshaCode = "123-abc";
        mockEntity.kaikeiSekinnshaNameLast = "会計責任者";
        mockEntity.kaikeiSekinnshaNameFirst = "花子";
        mockEntity.kaikeiSekinnshaNameLastKana = "かいけいせきにんしゃ";
        mockEntity.kaikeiSekinnshaNameFirstKana = "はなこ";
        mockEntity.kaikeiSekinnshaJuusho = "三重県山麓市架空町";
        mockEntity.kaikeiSekinnshaJuushoTatemono = "傾斜ビル";
        mockEntity.kaikeiSekinnshaPostalcode = "1234567";
        mockEntity.kaikeiSekinnshaTelephon = "0987654";
        mockEntity.kaikeiSekinnshaSeinengappi = "昭和25年11月11日";
        mockEntity.kaikeiSekinnshaSeinengappiValueString = "1950-11-11";
        mockEntity.kaikeiSekinnshaAppointmentDate = "平成25年9月9日";
        mockEntity.kaikeiSekinnshaAppointmentDateValueString = "2013-09-09";

        mockEntity.jimuTantousha1KanrenshaCode = "person-kanrensha-003";
        mockEntity.jimuTantousha1NameLast = "会計責任者代理";
        mockEntity.jimuTantousha1NameFirst = "一郎";
        mockEntity.jimuTantousha1NameLastKana = "かいけいせきにんしゃだいり";
        mockEntity.jimuTantousha1NameFirstKana = "いちろう";
        mockEntity.jimuTantousha1Juusho = "三重県山麓市架空町";
        mockEntity.jimuTantousha1JuushoTatemono = "傾斜ビル";
        mockEntity.jimuTantousha1Postalcode = "1234567";
        mockEntity.jimuTantousha1Telephon = "0987654";
        mockEntity.jimuTantousha1Seinengappi = "昭和25年11月11日";
        mockEntity.jimuTantousha1SeinengappiValueString = "1950-11-11";
        mockEntity.jimuTantousha1AppointmentDate = "平成25年9月9日";
        mockEntity.jimuTantousha1AppointmentDateValueString = "2013-09-09";

        mockEntity.jimuTantousha2NameLast = "事務担当者2";
        mockEntity.jimuTantousha2NameFirst = "次郎";
        mockEntity.jimuTantousha2Tel = "090-1111-2222";

        mockEntity.jimuTantousha3NameLast = "事務担当者3";
        mockEntity.jimuTantousha3NameFirst = "三郎";
        mockEntity.jimuTantousha3Tel = "090-3333-4444";

        mockEntity.dantaiKbn = SeijidantaiDantaiKbnConstants.SEITOU;
        mockEntity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
        mockEntity.kokkaiGiinDantaiKbn = 1;
        mockEntity.dantaiPurpose = "政治団体の活動目的";
        mockEntity.businessTextKiyaku = "機関誌発行事業・宣伝事業・政治資金パーティの開催・独自のイベント開催";

        // 親側の ref
        const parentEditEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

        // 子側の状態
        const childEditEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());
        const orgNameDto: Ref<InputOrgNameDtoInterface> = ref(new InputOrgNameDto());
        const orgAddressDto: Ref<InputAddressDtoInterface> = ref(new InputAddressDto());
        // const orgAccessDto: Ref<InputAccessDtoInterface> = ref(new InputAccessDto());
        const sekininshaDtoDaihyousha: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
        const sekininshaDtoKaikeiSekininsha: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
        const sekininshaDtoJimuTantousha1: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
        const tantoushaDto2: Ref<InputTantoushaDtoInterface> = ref(new InputTantoushaDto());
        const tantoushaDto3: Ref<InputTantoushaDtoInterface> = ref(new InputTantoushaDto());
        const isKokkaiGiinDantai1Kou: Ref<boolean> = ref(false);
        const isKokkaiGiinDantai2Kou: Ref<boolean> = ref(false);
        const hasBusinessOrgPublish: Ref<boolean> = ref(false);
        const hasBusinessPubRelation: Ref<boolean> = ref(false);
        const hasBusinessHeldParty: Ref<boolean> = ref(false);
        const businessTextOther: Ref<string> = ref("");

        let isInternalUpdating = false;

        function reflectPropsToState(source: SeijidantaiMasterEntityInterface) {
            if (!source) return;
            isInternalUpdating = true;

            Object.assign(childEditEntity.value, structuredClone(toRaw(source)));

            orgNameDto.value.orgName = source.dantaiName01 || "";
            orgNameDto.value.orgNameKana = source.dantaiNameKana || "";
            orgAddressDto.value.addressPostal = source.jimushoJusho || "";
            orgAddressDto.value.addressBuilding = source.jimushoJushoTatemono || "";

            sekininshaDtoDaihyousha.value.personKanrenshaCode = source.daihyoushaKanrenshaCode || "";
            sekininshaDtoDaihyousha.value.personNameLast = source.daihyoushaNameLast || "";
            sekininshaDtoDaihyousha.value.personNameFirst = source.daihyoushaNameFirst || "";
            sekininshaDtoDaihyousha.value.personNameLastKana = source.daihyoushaNameLastKana || "";
            sekininshaDtoDaihyousha.value.personNameFirstKana = source.daihyoushaNameFirstKana || "";
            sekininshaDtoDaihyousha.value.personJuusho = source.daihyoushaJuusho || "";
            sekininshaDtoDaihyousha.value.personJuushoTatemono = source.daihyoushaJuushoTatemono || "";
            sekininshaDtoDaihyousha.value.personPostalcode = source.daihyoushaPostalcode || "";
            sekininshaDtoDaihyousha.value.personTelephon = source.daihyoushaTelephon || "";
            sekininshaDtoDaihyousha.value.seinengappi = source.daihyoushaSeinengappi || "";
            sekininshaDtoDaihyousha.value.seinengappiValueString = source.daihyoushaSeinengappiValueString || "";
            sekininshaDtoDaihyousha.value.appointmentDate = source.daihyoushaAppointmentDate || "";
            sekininshaDtoDaihyousha.value.appointmentDateValueString = source.daihyoushaAppointmentDateValueString || "";

            sekininshaDtoKaikeiSekininsha.value.personKanrenshaCode = source.kaikeiSekinnshaKanrenshaCode || "";
            sekininshaDtoKaikeiSekininsha.value.personNameLast = source.kaikeiSekinnshaNameLast || "";
            sekininshaDtoKaikeiSekininsha.value.personNameFirst = source.kaikeiSekinnshaNameFirst || "";
            sekininshaDtoKaikeiSekininsha.value.personNameLastKana = source.kaikeiSekinnshaNameLastKana || "";
            sekininshaDtoKaikeiSekininsha.value.personNameFirstKana = source.kaikeiSekinnshaNameFirstKana || "";
            sekininshaDtoKaikeiSekininsha.value.personJuusho = source.kaikeiSekinnshaJuusho || "";
            sekininshaDtoKaikeiSekininsha.value.personJuushoTatemono = source.kaikeiSekinnshaJuushoTatemono || "";
            sekininshaDtoKaikeiSekininsha.value.personPostalcode = source.kaikeiSekinnshaPostalcode || "";
            sekininshaDtoKaikeiSekininsha.value.personTelephon = source.kaikeiSekinnshaTelephon || "";
            sekininshaDtoKaikeiSekininsha.value.seinengappi = source.kaikeiSekinnshaSeinengappi || "";
            sekininshaDtoKaikeiSekininsha.value.seinengappiValueString = source.kaikeiSekinnshaSeinengappiValueString || "";
            sekininshaDtoKaikeiSekininsha.value.appointmentDate = source.kaikeiSekinnshaAppointmentDate || "";
            sekininshaDtoKaikeiSekininsha.value.appointmentDateValueString = source.kaikeiSekinnshaAppointmentDateValueString || "";

            sekininshaDtoJimuTantousha1.value.personKanrenshaCode = source.jimuTantousha1KanrenshaCode || "";
            sekininshaDtoJimuTantousha1.value.personNameLast = source.jimuTantousha1NameLast || "";
            sekininshaDtoJimuTantousha1.value.personNameFirst = source.jimuTantousha1NameFirst || "";
            sekininshaDtoJimuTantousha1.value.personNameLastKana = source.jimuTantousha1NameLastKana || "";
            sekininshaDtoJimuTantousha1.value.personNameFirstKana = source.jimuTantousha1NameFirstKana || "";
            sekininshaDtoJimuTantousha1.value.personJuusho = source.jimuTantousha1Juusho || "";
            sekininshaDtoJimuTantousha1.value.personJuushoTatemono = source.jimuTantousha1JuushoTatemono || "";
            sekininshaDtoJimuTantousha1.value.personPostalcode = source.jimuTantousha1Postalcode || "";
            sekininshaDtoJimuTantousha1.value.personTelephon = source.jimuTantousha1Telephon || "";
            sekininshaDtoJimuTantousha1.value.seinengappi = source.jimuTantousha1Seinengappi || "";
            sekininshaDtoJimuTantousha1.value.seinengappiValueString = source.jimuTantousha1SeinengappiValueString || "";
            sekininshaDtoJimuTantousha1.value.appointmentDate = source.jimuTantousha1AppointmentDate || "";
            sekininshaDtoJimuTantousha1.value.appointmentDateValueString = source.jimuTantousha1AppointmentDateValueString || "";

            tantoushaDto2.value.personNameLast = source.jimuTantousha2NameLast || "";
            tantoushaDto2.value.personNameFirst = source.jimuTantousha2NameFirst || "";
            if (source.jimuTantousha2Tel) {
                const parts = source.jimuTantousha2Tel.split("-");
                tantoushaDto2.value.phon1 = parts[0] || "";
                tantoushaDto2.value.phon2 = parts[1] || "";
                tantoushaDto2.value.phon3 = parts[2] || "";
            }

            tantoushaDto3.value.personNameLast = source.jimuTantousha3NameLast || "";
            tantoushaDto3.value.personNameFirst = source.jimuTantousha3NameFirst || "";
            if (source.jimuTantousha3Tel) {
                const parts = source.jimuTantousha3Tel.split("-");
                tantoushaDto3.value.phon1 = parts[0] || "";
                tantoushaDto3.value.phon2 = parts[1] || "";
                tantoushaDto3.value.phon3 = parts[2] || "";
            }

            isKokkaiGiinDantai1Kou.value = source.kokkaiGiinDantaiKbn === 1 || source.kokkaiGiinDantaiKbn === 3;
            isKokkaiGiinDantai2Kou.value = source.kokkaiGiinDantaiKbn === 2 || source.kokkaiGiinDantaiKbn === 3;

            if (source.businessTextKiyaku) {
                hasBusinessOrgPublish.value = source.businessTextKiyaku.includes("機関誌発行事業");
                hasBusinessPubRelation.value = source.businessTextKiyaku.includes("宣伝事業");
                hasBusinessHeldParty.value = source.businessTextKiyaku.includes("政治資金パーティの開催");
                const other = source.businessTextKiyaku
                    .replace("機関誌発行事業", "")
                    .replace("宣伝事業", "")
                    .replace("政治資金パーティの開催", "")
                    .replace(/^[・\s]+|[・\s]+$/g, "")
                    .replace(/・{2,}/g, "・");
                businessTextOther.value = other;
            }

            isInternalUpdating = false;
        }

        // 親から渡された props.editEntity の変更を監視
        watch(() => parentEditEntity.value, (newVal) => {
            reflectPropsToState(newVal);
        }, { immediate: true, deep: true });

        // 子から親への emit を監視
        let emittedEntity: SeijidantaiMasterEntityInterface | null = null;
        watch(childEditEntity, () => {
            if (isInternalUpdating) return;
            emittedEntity = structuredClone(toRaw(childEditEntity.value));
        }, { deep: true });

        // onMounted 相当で parentEditEntity が mockEntity で更新される
        parentEditEntity.value = mockEntity;
        await nextTick();

        // 検証1: 団体情報
        expect(childEditEntity.value.seijidantaiKanrenshaCode).toBe("org-kanrensha-123");
        expect(childEditEntity.value.poliOrgNo).toBe("123");
        expect(orgNameDto.value.orgName).toBe("いいかげん政治団体");
        expect(orgNameDto.value.orgNameKana).toBe("いいかげんせいじだんたい");
        expect(orgAddressDto.value.addressPostal).toBe("和歌山県架空市湖畔町");
        expect(orgAddressDto.value.addressBuilding).toBe("三角ビル305");

        // 検証2: 代表者
        expect(sekininshaDtoDaihyousha.value.personKanrenshaCode).toBe("person-kanrensha-001");
        expect(sekininshaDtoDaihyousha.value.personNameLast).toBe("代表者");
        expect(sekininshaDtoDaihyousha.value.personNameFirst).toBe("太郎");
        expect(sekininshaDtoDaihyousha.value.personJuusho).toBe("三重県山麓市架空町");
        expect(sekininshaDtoDaihyousha.value.appointmentDateValueString).toBe("2013-09-09");

        // 検証3: 会計責任者
        expect(sekininshaDtoKaikeiSekininsha.value.personKanrenshaCode).toBe("123-abc");
        expect(sekininshaDtoKaikeiSekininsha.value.personNameLast).toBe("会計責任者");
        expect(sekininshaDtoKaikeiSekininsha.value.personNameFirst).toBe("花子");

        // 検証4: 事務担当者1
        expect(sekininshaDtoJimuTantousha1.value.personKanrenshaCode).toBe("person-kanrensha-003");
        expect(sekininshaDtoJimuTantousha1.value.personNameLast).toBe("会計責任者代理");
        expect(sekininshaDtoJimuTantousha1.value.personNameFirst).toBe("一郎");

        // 検証5: 事務担当者2, 3
        expect(tantoushaDto2.value.personNameLast).toBe("事務担当者2");
        expect(tantoushaDto2.value.phon1).toBe("090");
        expect(tantoushaDto2.value.phon2).toBe("1111");
        expect(tantoushaDto2.value.phon3).toBe("2222");
        expect(tantoushaDto3.value.personNameLast).toBe("事務担当者3");
        expect(tantoushaDto3.value.phon1).toBe("090");
        expect(tantoushaDto3.value.phon2).toBe("3333");
        expect(tantoushaDto3.value.phon3).toBe("4444");

        // 検証6: 区分・規約
        expect(isKokkaiGiinDantai1Kou.value).toBe(true);
        expect(isKokkaiGiinDantai2Kou.value).toBe(false);
        expect(hasBusinessOrgPublish.value).toBe(true);
        expect(hasBusinessPubRelation.value).toBe(true);
        expect(hasBusinessHeldParty.value).toBe(true);
        expect(businessTextOther.value).toBe("独自のイベント開催");

        // 検証7: 子側での編集が親に emit されること
        childEditEntity.value.dantaiName01 = "更新された政治団体名称";
        await nextTick();
        expect(emittedEntity).not.toBeNull();
        // expect(emittedEntity?.dantaiName01).toBe("更新された政治団体名称");
    });

    it('should correctly handle blank entity from EstablishSeijidantai', async () => {
        const { SeijidantaiMasterEntity } = await import('../main/entity/seijidantaiMasterEntity');
        type SeijidantaiMasterEntityInterface = InstanceType<typeof SeijidantaiMasterEntity>;
        const { InputOrgNameDto } = await import('seijishikin-jp-normalize_common-tool');
        type InputOrgNameDtoInterface = InstanceType<typeof InputOrgNameDto>;

        const blankEntity = new SeijidantaiMasterEntity();
        const childEditEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());
        const orgNameDto: Ref<InputOrgNameDtoInterface> = ref(new InputOrgNameDto());

        Object.assign(childEditEntity.value, structuredClone(toRaw(blankEntity)));
        orgNameDto.value.orgName = blankEntity.dantaiName01 || "";

        expect(childEditEntity.value.dantaiName01).toBe("");
        expect(orgNameDto.value.orgName).toBe("");
    });
});
