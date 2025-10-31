

function serializeCandidateData(candidate_input) {
    if (candidate_input.school) {
        candidate_input.school = String(candidate_input.school).toUpperCase();
    }
    if (candidate_input.campus) {
        candidate_input.campus = String(candidate_input.campus).toUpperCase();
    }

    if (candidate_input.civility) {
        if (candidate_input.civility === 'neutral') {
            candidate_input.sex = 'N';
        } else {
            candidate_input.sex = candidate_input.civility === 'MR' ? 'M' : 'F';
        }
    }

    if (candidate_input.tag_ids === null) {
        candidate_input.tag_ids = [];
    }
}