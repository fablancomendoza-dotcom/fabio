const { ok } = require ("../utils/response");
const {TermsService } = require ("../service/terms.service");

const service = new TermsService ();

async function getTerms(req, res, next){
    try{

        const result= await service.getTerms();
        
        return ok(res,200,result);

    } catch (error) {

        next(error);
    }
}

module.exports = {
    getTerms
};