const path = require("path");
const  { readJson} = require ("../utils/fileDd"),

class TermsRepository {


    constructor () {

        this.filePath = path.join(__dirname, "../../data/terms.json");

    }

    async getTerms(){

        const data =await readJson(this.filePath);

        return data;
    }
}    