// Problem: https://leetcode.com/problems/ipo

/**
 * @param {number} k
 * @param {number} w
 * @param {number[]} profits
 * @param {number[]} capital
 * @return {number}
 */
var findMaximizedCapital = function (k, w, profits, capital) {
    const captialProfitHash = {};
    let thisCaptialProfitHash;

    for (
        let i = 0, c = capital[i], p = profits[i];
        i < capital.length;
        ++i, c = capital[i], p = profits[i]
    ) {
        thisCaptialProfitHash = captialProfitHash[c];

        if (thisCaptialProfitHash === undefined) {
            captialProfitHash[c] = {
                [p]: 1,
                length: p + 1
            };
        } else if (thisCaptialProfitHash[p] === undefined) {
            thisCaptialProfitHash[p] = 1;
            if (p > thisCaptialProfitHash.length) thisCaptialProfitHash.length = p;
        } else {
            thisCaptialProfitHash[p]++;
        }
    }

    let highestProfitInCaptial, maxCaptialProfit, workN = k, budget = w, maxCaptial = undefined, maxProfit = 0;;

    while (workN--) {
        maxCaptial = undefined;
        maxProfit = 0;

        for (const c in captialProfitHash) {
            if (parseInt(c) <= budget) {
                try {
                    Array.prototype.reduceRight.call(captialProfitHash[c], (prev, val, mProfit) => {
                        highestProfitInCaptial = parseInt(mProfit);

                        throw 'err';
                    }, 0)
                } catch (err) { }

                if (highestProfitInCaptial > maxProfit) {
                    maxCaptial = c;
                    maxProfit = highestProfitInCaptial;
                }
            } else break;
        }

        // If there are no usable profits found for the budget, we are done
        if (maxCaptial === undefined) break;

        budget += maxProfit;

        maxCaptialProfit = captialProfitHash[maxCaptial];

        if (--maxCaptialProfit[maxProfit] === 0) {
            delete maxCaptialProfit[maxProfit];

            let isEmpty = true;
            for (const p in maxCaptialProfit) {
                isEmpty = false;
                break;
            }
            if (isEmpty) delete captialProfitHash[maxCaptial];
        }
    }

    return budget;
};

console.log(findMaximizedCapital(3, 0, [1, 2, 3], [0, 1, 2]));