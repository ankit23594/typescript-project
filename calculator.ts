type InvestmentData = {
    initialAmount: number;
    annualContribution: number;
    expectedReturn : number;
    duration: number;
};

type InvestmentResult = {
    year: string;
    totalAmount: number;
    totalContributions: number;
    totalInterestEarned: number;
};

type CalculationResult = InvestmentResult[] | string;

function calculateInvestment(data: InvestmentData): CalculationResult {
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

    const annualResults: InvestmentResult[] = [];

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

function printResults(result: CalculationResult) {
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
    expectedReturn : 5,
    duration: 2
});

printResults(results);