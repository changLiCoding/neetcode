class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        // let l = 0;
        // let r = heights.length - 1;
        // let maxArea = 0

        // while (l < r) {
        //     const w = r - l 
        //     const currentArea = w * Math.min(heights[l], heights[r]);
        //     maxArea = Math.max(maxArea, currentArea);

        //     if (heights[l] > heights[r]) {
        //         r--
        //     } else {
        //         l++
        //     }
        // }
        // return maxArea


        let max = 0;
        let l = 0;
        let r = heights.length - 1

        while (l < r) {
            const w = r - l;
            const h = Math.min(heights[l], heights[r]);

            let current = w * h
            max = Math.max(current, max);
            if (heights[r] > heights[l]) {
                l++
            } else {
                r--
            }
        }

        return max
    }
}
