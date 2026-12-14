import { describe, it, expect, vi } from 'vitest';
import { ShuushiDocV5KatsudouKuikiConstants, ShuushiDocV5KokkaiGiinShubestuConstants } from 'seijishikin-jp-normalize';

// Node環境でのsessionStorageモック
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

describe('establish common functions test', () => {
    describe('getTodokedesaki', async () => {
        const { default: getTodokedesaki } = await import('../../../main/common/establish/getTodokedesaki');

        it('should return 総務大臣 when katsudouKuikiKbn is COMPLEX_PREF', () => {
            const result = getTodokedesaki(ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF, '東京都');
            expect(result).toBe('総務大臣');
        });

        it('should return submissionPrefName + 選挙管理委員会 when katsudouKuikiKbn is not COMPLEX_PREF', () => {
            const result = getTodokedesaki(ShuushiDocV5KatsudouKuikiConstants.DOUITSU, '東京都');
            expect(result).toBe('東京都選挙管理委員会');
        });

        it('should handle empty submissionPrefName correctly', () => {
            const result = getTodokedesaki(ShuushiDocV5KatsudouKuikiConstants.DOUITSU, '');
            expect(result).toBe('選挙管理委員会');
        });
    });

    describe('isSozeiTokubetsuSochi', async () => {
        const { default: isSozeiTokubetsuSochi } = await import('../../../main/common/establish/isSozeiTokubetsuSochi');
        const { SeijidantaiDantaiKbnConstants } = await import('seijishikin-jp-normalize_common-tool');

        it('should return true for SEITOU', () => {
            const result = isSozeiTokubetsuSochi(SeijidantaiDantaiKbnConstants.SEITOU, '');
            expect(result).toBe(true);
        });

        it('should return true for SEIJI_SHIKIN_DANTAI', () => {
            const result = isSozeiTokubetsuSochi(SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI, '');
            expect(result).toBe(true);
        });

        it('should return true when politician1Name1 is provided for other dantaiKbn', () => {
            const result = isSozeiTokubetsuSochi(SeijidantaiDantaiKbnConstants.SONOTA, '山田');
            expect(result).toBe(true);
        });

        it('should return false for SONOTA when politician1Name1 is blank', () => {
            const result = isSozeiTokubetsuSochi(SeijidantaiDantaiKbnConstants.SONOTA, '');
            expect(result).toBe(false);
        });

        it('should return false for SONOTA when politician1Name1 is null or undefined', () => {
            expect(isSozeiTokubetsuSochi(SeijidantaiDantaiKbnConstants.SONOTA, null)).toBe(false);
            expect(isSozeiTokubetsuSochi(SeijidantaiDantaiKbnConstants.SONOTA, undefined)).toBe(false);
            expect(isSozeiTokubetsuSochi(SeijidantaiDantaiKbnConstants.SONOTA)).toBe(false);
        });
    });

    describe('getGiinShubetsuText', async () => {
        const { default: getGiinShubetsuText } = await import('../../../main/common/establish/getGiinShubetsuText');

        it('should return 衆議院 for SHUUGIIN', () => {
            const result = getGiinShubetsuText(ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN);
            expect(result).toBe('衆議院');
        });

        it('should return 参議院 for SANGIIN', () => {
            const result = getGiinShubetsuText(ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN);
            expect(result).toBe('参議院');
        });

        it('should return 地方議会 for 3', () => {
            const result = getGiinShubetsuText(3);
            expect(result).toBe('地方議会');
        });

        it('should return empty string for other values', () => {
            expect(getGiinShubetsuText(0)).toBe('');
            expect(getGiinShubetsuText(99)).toBe('');
        });
    });

    describe('createCoverOrganizationDto', async () => {
        const { default: createCoverOrganizationDto } = await import('../../../main/common/establish/createCoverOrganizationDto');
        const { SeijidantaiMasterEntity } = await import('../../../main/entity/seijidantaiMasterEntity');

        it('should map SeijidantaiMasterEntity to Sheet070100CoverOrganizationDto correctly', () => {
            const entity = new SeijidantaiMasterEntity();
            entity.dantaiNameKana = 'てすとだんたい';
            entity.dantaiName01 = 'テスト団体';
            entity.jimushoJusho = '東京都千代田区1-1';
            entity.jimushoJushoTatemono = '千代田ビル101';
            entity.daihyoushaNameLast = '代表';
            entity.daihyoushaNameFirst = '太郎';
            entity.kaikeiSekinnshaNameLast = '会計';
            entity.kaikeiSekinnshaNameFirst = '次郎';
            entity.jimuTantousha1NameLast = '事務';
            entity.jimuTantousha1NameFirst = '三郎';
            entity.jimuTantousha1Telephon = '03-1234-5678';
            entity.dantaiKbn = "01";
            entity.katsudouKuikiKbn = 2;
            entity.politician1Name1 = '政治家';
            entity.politician1Name2 = '花子';
            entity.politician1GiinShubetsuString = '衆議院';
            entity.politician1GenshokuKouhoString = '現職';

            const dto = createCoverOrganizationDto(entity);

            expect(dto.dantaiNameKana).toBe('てすとだんたい');
            expect(dto.dantaiName01).toBe('テスト団体');
            expect(dto.jimushoJusho).toBe('東京都千代田区1-1');
            expect(dto.jimushoJushoTatemono).toBe('千代田ビル101');
            expect(dto.daihyoushaNameLast).toBe('代表');
            expect(dto.daihyoushaNameFirst).toBe('太郎');
            expect(dto.kaikeiSekinnshaNameLast).toBe('会計');
            expect(dto.kaikeiSekinnshaNameFirst).toBe('次郎');
            expect(dto.jimuTantousha1NameLast).toBe('事務');
            expect(dto.jimuTantousha1NameFirst).toBe('三郎');
            expect(dto.jimuTantousha1Tel).toBe('03-1234-5678');
            expect(dto.dantaiKbn).toBe(1);
            expect(dto.katsudouKuikiKbn).toBe(2);
            expect(dto.kokkaiGiinDantaiKbn).toBe(1);
            expect(dto.kokkaiGiin1NameLast).toBe('政治家');
            expect(dto.kokkaiGiin1NameFirst).toBe('花子');
            expect(dto.kokkaiGiin1ShuuSan).toBe('衆議院');
            expect(dto.kokkaiGiin1GenKouho).toBe('現職');
        });
    });

    describe('createKanrenshaSeijidantaiDto', async () => {
        const { default: createKanrenshaSeijidantaiDto } = await import('../../../main/common/establish/createKanrenshaSeijidantaiDto');
        const { SeijidantaiMasterEntity } = await import('../../../main/entity/seijidantaiMasterEntity');
        const { InputOrgNameDto, InputAddressDto, InputAccessDto } = await import('seijishikin-jp-normalize_common-tool');

        it('should map entity and input dtos to KanrenshaSeijidantaiDto correctly', () => {
            const entity = new SeijidantaiMasterEntity();
            entity.daihyoushaKanrenshaCode = 'rep-code-001';
            entity.daihyoushaNameLast = '代表';
            entity.daihyoushaNameFirst = '太郎';
            entity.kaikeiSekinnshaKanrenshaCode = 'mgr-code-001';
            entity.kaikeiSekinnshaNameLast = '会計';
            entity.kaikeiSekinnshaNameFirst = '花子';
            entity.poliOrgNo = 'POLI-123';
            entity.dantaiKbn = "05";

            const nameDto = new InputOrgNameDto();
            nameDto.orgName = '政治団体A';
            const addressDto = new InputAddressDto();
            addressDto.addressPostal = '東京都千代田区';
            const accessDto = new InputAccessDto();
            accessDto.phon1 = '03';

            const dto = createKanrenshaSeijidantaiDto(entity, nameDto, addressDto, accessDto);

            expect(dto.inputOrgNameDto.orgName).toBe('政治団体A');
            expect(dto.inputAddressDto.addressPostal).toBe('東京都千代田区');
            expect(dto.inputAccessDto.phon1).toBe('03');
            expect(dto.orgDelegateLeastDto.personKanrenshaCode).toBe('rep-code-001');
            expect(dto.orgDelegateLeastDto.personName).toBe('代表太郎');
            expect(dto.accounrMgrLeastDto.personKanrenshaCode).toBe('mgr-code-001');
            expect(dto.accounrMgrLeastDto.personName).toBe('会計花子');
            expect(dto.poliOrgNo).toBe('POLI-123');
            expect(dto.dantaiKbn).toBe(5);
        });
    });

    describe('openPreviewWindow', async () => {
        const { default: openPreviewWindow } = await import('../../../main/common/establish/openPreviewWindow');

        it('should resolve route and call window.open with resolved href', () => {
            const mockRouter = {
                resolve: vi.fn().mockReturnValue({ href: 'https://example.com/preview?tab=posts&data=testData' })
            };
            const windowOpenMock = vi.fn();
            (globalThis as any).window = { open: windowOpenMock };

            try {
                openPreviewWindow(mockRouter as any, '/preview-path', 'testData');

                expect(mockRouter.resolve).toHaveBeenCalledWith({
                    path: '/preview-path',
                    query: {
                        tab: 'posts',
                        data: 'testData'
                    }
                });
                expect(windowOpenMock).toHaveBeenCalledWith(
                    'https://example.com/preview?tab=posts&data=testData',
                    '_blank',
                    'noopener,noreferrer'
                );
            } finally {
                delete (globalThis as any).window;
            }
        });
    });
});
