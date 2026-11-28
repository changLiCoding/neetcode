class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
    // const numMap = new Map();

    // for (let i in numbers) {
    // const targetNum = target - numbers[i];

    // if (numMap.has(targetNum)) {
    //   return [parseInt(numMap.get(targetNum)) + 1 , parseInt(i) + 1]
    // }

    // numMap.set(numbers[i], parseInt(i));
    // }

        const map = new Map();

        for (let i = 0; i < numbers.length; i++) {
            const temp = target - numbers[i]

            if (map.has(temp)) {
                return [map.get(temp) + 1, i + 1]
            }

            map.set(numbers[i], i)
        }

        return []
    }
}
