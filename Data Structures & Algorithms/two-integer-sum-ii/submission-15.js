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

        // const map = new Map();

        // for (let i = 0; i < numbers.length; i++) {
        //     const temp = target - numbers[i]

        //     if (map.has(temp)) {
        //         return [map.get(temp) + 1, i + 1]
        //     }

        //     map.set(numbers[i], i)
        // }

        // return []


        let i = 0;
        while (i < numbers.length) {
            let l = i + 1,
                r = numbers.length - 1;
            const temp = target - numbers[i]
            while (l <= r) {
                const mid = l + Math.floor((r - l) / 2);

                if (temp === numbers[mid]) {
                    return [i + 1, mid + 1];
                } else if (temp < numbers[mid]) {
                    r = mid - 1;
                } else {
                    l = mid + 1;
                }
            } 
            i++
        }

        return [];
    }
}
