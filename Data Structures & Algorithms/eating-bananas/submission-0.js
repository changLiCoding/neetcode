class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        const sum = piles.reduce((acc, curr) => acc + curr, 0)
        let minRate = Math.ceil(sum / h );
        let maxRate = Math.max(...piles);
        let result = maxRate;
        console.log('min: ', minRate, 'max: ', maxRate, piles)
        while (minRate <= maxRate) {
            const mid = Math.floor((maxRate + minRate) / 2)
            const total = piles.reduce((acc, curr) => acc + Math.ceil(curr / mid),0);

            console.log('total: ', total, 'mid: ', mid, 'minRate: ', minRate, 'maxRate: ', maxRate)

            if (total > h) {
                minRate = mid + 1
            } else if (total <= h) {
                result = mid;
                maxRate = mid - 1;
            }
        }

        return result;
    }   
}
