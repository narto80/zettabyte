
async function validateIban(candidate_input) {
    await validateIbanForParent(candidate_input);
    await validateIbanForCandidate(candidate_input);
    await validateIbanForPaymentSupport(candidate_input);
}

async function validateIbanForParent(candidate_input) {
    if (candidate_input.parents && candidate_input.parents.length) {
        for (let parent of candidate_input.parents) {
            if (parent.iban && parent.bic && parent.account_holder_name) {
                const ibanHistory = await IbanHistoryModel.create({
                    candidate_id: _id,
                    iban: parent.iban,
                    bic: parent.bic,
                    account_holder_name: parent.account_holder_name,
                    financial_support_first_name: parent.name,
                    financial_support_last_name: parent.family_name,
                });

                try {
                    await CandidateUtility.validateIbanBicCandidate(parent.iban, parent.bic);
                    await IbanHistoryModel.updateOne({ _id: ibanHistory._id }, { $set: { message: 'success' } });
                } catch (error) {
                    await IbanHistoryModel.updateOne({ _id: ibanHistory._id }, { $set: { message: error } });

                    throw new ApolloError(error);
                }
            }
        }
    }
}

async function validateIbanForCandidate(candidate_input) {
    // validate iban & bic candidate
    if (candidate_input.iban && candidate_input.bic && candidate_input.account_holder_name) {
        const ibanHistory = await IbanHistoryModel.create({
            candidate_id: _id,
            iban: candidate_input.iban,
            bic: candidate_input.bic,
            account_holder_name: candidate_input.account_holder_name,
        });

        try {
            // *************** check iban input is valid
            await CandidateUtility.validateIbanBicCandidate(candidate_input.iban, candidate_input.bic);

            // *************** udpate the iban history with massage is success
            await IbanHistoryModel.updateOne({ _id: ibanHistory._id }, { $set: { message: 'success' } });
        } catch (error) {
            // *************** udpate the iban history with massage is error
            await IbanHistoryModel.updateOne({ _id: ibanHistory._id }, { $set: { message: error } });

            throw new ApolloError(error);
        }
    }
}

async function validateIbanForPaymentSupport(candidate_input) {
    if (candidate_input.payment_supports && candidate_input.payment_supports.length) {
        for (let payment_support of candidate_input.payment_supports) {
            if (payment_support.iban && payment_support.bic && payment_support.account_holder_name) {
                const ibanHistory = await IbanHistoryModel.create({
                    candidate_id: _id,
                    iban: payment_support.iban,
                    bic: payment_support.bic,
                    account_holder_name: payment_support.account_holder_name,
                    financial_support_first_name: payment_support.name,
                    financial_support_last_name: payment_support.family_name,
                });

                try {
                    // *************** check iban input is valid
                    await CandidateUtility.validateIbanBicCandidate(payment_support.iban, payment_support.bic);

                    // *************** udpate the iban history with massage is success
                    await IbanHistoryModel.updateOne({ _id: ibanHistory._id }, { $set: { message: 'success' } });
                } catch (error) {
                    // *************** udpate the iban history with massage is error
                    await IbanHistoryModel.updateOne({ _id: ibanHistory._id }, { $set: { message: error } });

                    throw new ApolloError(error);
                }
            }
        }
    }

}

function validateSelectedPaymentPlan(candidate_input, oldSelectedPaymentPlanData) {
    if (
        candidate_input &&
        oldSelectedPaymentPlanData &&
        oldSelectedPaymentPlanData.total_amount &&
        oldSelectedPaymentPlanData.total_amount > 0 &&
        candidate_input.selected_payment_plan &&
        typeof oldSelectedPaymentPlanData === 'object' &&
        typeof candidate_input.selected_payment_plan === 'object'
    ) {
        for (const [key, value] of Object.entries(candidate_input.selected_payment_plan)) {
            if (String(candidate_input.selected_payment_plan[key]) !== String(oldSelectedPaymentPlanData[key])) {
                throw new ApolloError('payment plan is already selected!');
            }
        }
    }
}

async function validatePaymentMethod(oldCandidate, candidate_input) {
    if (!oldCandidate.admission_process_id) {
    if (is_from_admission_form || (candidate_input.payment_method && candidate_input.payment_method !== oldCandidate.payment_method)) {
      await CandidateUtility.validateCandidateInput(candidate_input, oldCandidate);

      if (
        ['registered', 'engaged', 'resigned_after_engaged', 'resigned_after_registered'].includes(oldCandidate.candidate_admission_status)
      ) {
        const current_step = await CandidateUtility.getCandidateCurrentStep(oldCandidate);
        if (!candidate_input.payment_method && current_step !== 'down_payment') {
          throw new ApolloError('Cannot edit data, candidate already signed school contract!');
        }
      }
    }
  }
}

