interface ArticleBodyDtoInterface {

    /** 条文通し番号  */
    tohshiNo: number;

    /** 条文本文  */
    bodyString: string;
}

class ArticleBodyDto implements ArticleBodyDtoInterface {

    /** 条文通し番号  */
    tohshiNo: number;

    /** 条文本文  */
    bodyString: string;


    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.tohshiNo = INIT_NUMBER;
        this.bodyString = INIT_STRING;
    }
}

export { type ArticleBodyDtoInterface, ArticleBodyDto }
