// Problem: https://leetcode.com/problems/ipo

function findMaxInCaptialHash(captialHash) {
    let maxProfit = -1;
    try {
        Array.prototype.reduceRight.call(captialHash, (prev, val, mProfit) => {
            maxProfit = parseInt(mProfit);
            throw 'err';
        }, 0);
    } catch (e) { }

    return maxProfit;
}

/**
 * @param {number} k
 * @param {number} w
 * @param {number[]} profits
 * @param {number[]} capital
 * @return {number}
 */
var findMaximizedCapital = function (k, w, profits, capital) {
    const captialProfitHash = {}, budgetCaptialProfithash = { length: 0 };
    let thisCaptialProfitHash, budget = w;

    for (
        let i = 0, c = capital[i], p = profits[i];
        i < capital.length;
        ++i, c = capital[i], p = profits[i]
    ) {
        if (budget < c) {
            thisCaptialProfitHash = captialProfitHash[c];

            if (thisCaptialProfitHash === undefined) {
                captialProfitHash[c] = { [p]: 1, length: p + 1 };
            } else if (thisCaptialProfitHash[p] === undefined) {
                thisCaptialProfitHash[p] = 1;
                if (p >= thisCaptialProfitHash.length) thisCaptialProfitHash.length = p + 1;
            } else {
                thisCaptialProfitHash[p]++;
            }
        } else {
            if (budgetCaptialProfithash[p] === undefined) {
                budgetCaptialProfithash[p] = 1;
                if (p >= budgetCaptialProfithash.length) budgetCaptialProfithash.length = p + 1;
            } else budgetCaptialProfithash[p]++;
        }
    }

    let workN = k, maxProfit = budgetCaptialProfithash.length - 1, nextEligibleCaptial = Infinity;

    for (const c in captialProfitHash) {
        nextEligibleCaptial = parseInt(c);
        break;
    }

    while (maxProfit > 0) {
        do {
            budget += maxProfit;

            --budgetCaptialProfithash[maxProfit];

            // Delete this profit entry, if there are no more profit count left
            if (budgetCaptialProfithash[maxProfit] === 0) {
                delete budgetCaptialProfithash[maxProfit];
                maxProfit = -1;
            }

            --workN;
        } while (
            nextEligibleCaptial > budget
            && maxProfit > 0
            && workN
        );

        // If there are no more projects that can be taken, we are done
        if (!workN) break;

        nextEligibleCaptial = Infinity;

        let thisMaxProfit;
        // Club all the lower captials into the budgetCaptialProfithash
        for (let c in captialProfitHash) {
            c = parseInt(c);
            if (c > budget) {
                nextEligibleCaptial = c;
                break;
            }

            thisCaptialProfitHash = captialProfitHash[c];
            thisMaxProfit = findMaxInCaptialHash(thisCaptialProfitHash);

            if (budgetCaptialProfithash[thisMaxProfit] === undefined) {
                budgetCaptialProfithash[thisMaxProfit] = thisCaptialProfitHash[thisMaxProfit];
                if (thisMaxProfit >= budgetCaptialProfithash.length) budgetCaptialProfithash.length = thisMaxProfit + 1;
            } else {
                budgetCaptialProfithash[thisMaxProfit] += thisCaptialProfitHash[thisMaxProfit];
            }

            delete thisCaptialProfitHash[thisMaxProfit];
            if (findMaxInCaptialHash(thisCaptialProfitHash) === -1) delete captialProfitHash[c];
        }


        maxProfit = findMaxInCaptialHash(budgetCaptialProfithash);
        budgetCaptialProfithash.length = maxProfit + 1;
        maxProfit = budgetCaptialProfithash.length - 1;
    }

    return budget;
};
