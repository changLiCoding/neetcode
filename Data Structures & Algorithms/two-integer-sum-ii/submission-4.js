class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const numMap = new Map();

        for (let i in numbers) {
            const targetNum = target - numbers[i];

            if (numMap.has(targetNum)) {
                return [parseInt(numMap.get(targetNum)) + 1, parseInt(i) + 1 ]
            }

            numMap.set(numbers[i], i)

            console.log(numMap)
        }
    }
}
