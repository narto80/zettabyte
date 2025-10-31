

function serializeCandidateLegalRepresentative(candidate_input) {
    // ******************* check if unique_id is exist in legal representative, if exist, then use old representative, otherwise create new using UUID
    if (candidate_input.legal_representative && !candidate_input.legal_representative.unique_id) {
        candidate_input.legal_representative.unique_id =
            oldCandidate.legal_representative && oldCandidate.legal_representative.unique_id
                ? oldCandidate.legal_representative.unique_id
                : common.create_UUID();
    }

    // ******************* check candidate if have civility not exist, then use parental link to add civility
    if (
        candidate_input.legal_representative &&
        !candidate_input.legal_representative.civility &&
        candidate_input.legal_representative.parental_link
    ) {
        const relations = ['father', 'grandfather', 'uncle'];
        const parentalLink =
            candidate_input.legal_representative && candidate_input.legal_representative.parental_link
                ? candidate_input.legal_representative.parental_link
                : '';
        candidate_input.legal_representative.civility = parentalLink === 'other' ? '' : relations.includes(parentalLink) ? 'MR' : 'MRS';
    }

    // ******************* make last name legal representative to uppercase
    if (candidate_input.legal_representative && candidate_input.legal_representative.last_name) {
        candidate_input.legal_representative.last_name = candidate_input.legal_representative.last_name.toUpperCase();
    }
}