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

        // let max = 0;
        // let i = 0;
        // while (i < heights.length) {
        //     let r = heights.length - 1
        //     while (r > i) {
        //         const w = r - i;
        //         const area = w * Math.min(heights[i], heights[r])
        //         console.log(w, area, max, Math.min(heights[i], heights[r]), heights[i], heights[r])
        //         max = Math.max(max, area)
        //         r--
        //     }
        //     i++
        // }
        // return max

        let max = 0;
        let l = 0;
        let r = heights.length - 1
        while (l < r) {
            const h = Math.min(heights[r], heights[l])
            const w = r - l;
            const current = h * w;
            max = Math.max(max, current)

            if (heights[l] < heights[r]) {
                l++
            } else {
                r--
            }
        }
        return max

        // let max = 0;
        // let l = 0;
        // let r = heights.length - 1
        // while (l < r) {
        //     const w = r - l;
        //     const h = Math.min(heights[l], heights[r]);
        //     let current = w * h
        //     max = Math.max(current, max);
        //     if (heights[r] > heights[l]) {
        //         l++
        //     } else {
        //         r--
        //     }
        // }
        // return max
    }
}
