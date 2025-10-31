
async function validateAdmissionStatus() {
    // To update candidate status, and validation on readmission assignment table
    if (
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'registered' &&
            candidate_input.candidate_admission_status === 'resigned') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'registered' &&
            candidate_input.candidate_admission_status === 'resigned_after_engaged') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'registered' &&
            candidate_input.candidate_admission_status === 'resigned_after_registered') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'registered' &&
            candidate_input.candidate_admission_status === 'no_show') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'registered' &&
            candidate_input.candidate_admission_status === 'resignation_missing_prerequisites') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'registered' &&
            candidate_input.candidate_admission_status === 'resign_after_school_begins') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'registered' &&
            candidate_input.candidate_admission_status === 'report_inscription')
    ) {
        const candidateFound = await CandidateModel.findById(oldCandidate._id).select('student_id').lean();
        const otherCandidateSameStudent = await CandidateModel.find({ student_id: candidateFound.student_id }).select('_id').lean();

        let candidateIds = [];
        if (otherCandidateSameStudent.length === 0) {
            candidateIds.push(oldCandidate._id);
        } else {
            otherCandidateSameStudent.map((candidateId) => candidateIds.push(candidateId._id));
        }

        await CandidateModel.updateMany(
            { _id: { $in: candidateIds }, readmission_status: 'assignment_table' },
            {
                $set: {
                    is_student_resigned: true,
                },
            }
        );
    }

    if (
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'resigned' &&
            candidate_input.candidate_admission_status === 'registered') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'resigned_after_engaged' &&
            candidate_input.candidate_admission_status === 'registered') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'resigned_after_registered' &&
            candidate_input.candidate_admission_status === 'registered') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'no_show' &&
            candidate_input.candidate_admission_status === 'registered') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'resignation_missing_prerequisites' &&
            candidate_input.candidate_admission_status === 'registered') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'resign_after_school_begins' &&
            candidate_input.candidate_admission_status === 'registered') ||
        (candidate_input.candidate_admission_status &&
            oldCandidate.candidate_admission_status === 'report_inscription' &&
            candidate_input.candidate_admission_status === 'registered')
    ) {
        const candidateFound = await CandidateModel.findById(oldCandidate._id).select('student_id').lean();
        const otherCandidateSameStudent = await CandidateModel.find({ student_id: candidateFound.student_id }).select('_id').lean();

        let candidateIds = [];
        if (otherCandidateSameStudent.length === 0) {
            candidateIds.push(oldCandidate._id);
        } else {
            otherCandidateSameStudent.map((candidateId) => candidateIds.push(candidateId._id));
        }

        await CandidateModel.updateMany(
            { _id: { $in: candidateIds }, readmission_status: 'assignment_table' },
            {
                $set: {
                    is_student_resigned: false,
                },
            }
        );
    }
}


