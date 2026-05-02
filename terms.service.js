const { TermsRepository} = require ("../repositories/terms.repository");
class TermsService {
    
    constructor() {

        this.termsRepo = new TermsRepository();

    }

    async getTerms(){

        const data = await this.termsRepo.getTerms();

        return data.message;
    }
}

