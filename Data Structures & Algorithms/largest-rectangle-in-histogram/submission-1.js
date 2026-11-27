class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        let maxArea = 0;
        const stack = [];

        for (let i = 0; i < heights.length; i++) {
            let start = i;
            const h = heights[i];

            while (stack.length > 0 && stack.at(-1)[1] > h) {
                const [index, height] = stack.pop();
                const area = height * (i - index);
                maxArea = Math.max(maxArea, area);
                start = index
            }
            stack.push([start, h]);
        }
        console.log(stack)
        for (let i = 0; i < stack.length; i++) {
            const [index, height] = stack[i];
            maxArea = Math.max(maxArea, height * (heights.length - index));

        }

        return maxArea;

    };
}
