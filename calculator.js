"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateInvestment(data) {
    const { initialAmount, annualContribution, expectedReturn, duration } = data;
    if (initialAmount < 0) {
        return 'Initial investment amount must be atleast zero';
    }
    if (duration <= 0) {
        return 'No valid amount of years provided';
    }
    if (expectedReturn < 0) {
        return 'Expected return must be atleast zero';
    }
    let total = 0;
    let totalContributions = 0;
    let totalInterestEarned = 0;
    const annualResults = [];
    for (let i = 0; i < duration; ++i) {
        total = total * (1 + expectedReturn);
        totalInterestEarned = total - totalContributions - initialAmount;
        totalContributions = totalContributions + annualContribution;
        total = total + annualContribution;
        annualResults.push({
            year: 'Year ' + (i + 1),
            totalAmount: total,
            totalContributions,
            totalInterestEarned
        });
    }
    return annualResults;
}
function printResults(result) {
    if (typeof results === 'string') {
        console.log(results);
        return;
    }
    for (const yearEndResult of results) {
        console.log(yearEndResult);
    }
}
const results = calculateInvestment({
    initialAmount: 400,
    annualContribution: 200,
    expectedReturn: 5,
    duration: 2
});
printResults(results);
//# sourceMappingURL=calculator.js.map