class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        // const maxLeft = [];
        // const maxRight = [];
        // let max = 0

        // for (var i = 0; i < height.length; i++) {
        //     maxLeft.push(max)
        //     max = Math.max(max, height[i]);
        // }

        // max = 0;
        // for (var i = height.length - 1; i > -1; i--) {
        //     maxRight.unshift(max);
        //     max = Math.max(max, height[i]);
        // }

        // let res = 0;

        // console.log('maxleft', maxLeft, 'maxRight: ', maxRight);

        // for (var i = 0; i < height.length; i++) {
        //     const h = Math.min(maxLeft[i], maxRight[i]);

        //     res = res + (h - height[i] > 0 ? h - height[i] : 0);
            
        // }

        // return res

        // const maxR = [];
        // const maxL = [];
        // let maxTemp = 0;

        // for (let i = 0; i < height.length; i++) {
        //     maxL.push(maxTemp);
        //     maxTemp = Math.max(maxTemp, height[i])
        // }

        // maxTemp = 0;

        // for (let i = height.length - 1; i > -1; i--) {
        //     maxR.unshift(maxTemp);
        //     maxTemp = Math.max(maxTemp, height[i])
        // }

        // let res = 0;

        // for (let i = 0; i < height.length; i++) {
        //     const h = Math.min(maxR[i], maxL[i])

        //     res += h - height[i] > 0 ? h - height[i] : 0;
        // }
        // return res;

        const maxL = [];
        const maxR = [];
        let maxTemp = 0;

        for (const h of height) {
            maxL.push(maxTemp)
            maxTemp = Math.max(h, maxTemp)
        }
        maxTemp = 0;
        for (let i = height.length - 1; i > -1; i--) {
            maxR.unshift(maxTemp);
            maxTemp = Math.max(maxTemp, height[i]);
        }
        let res = 0;
        for (let i = 0; i < height.length; i++) {
            const h = Math.min(parseInt(maxL[i]), parseInt(maxR[i]));
            res = res + (h - height[i] > 0 ? h -height[i] : 0)
        }
        return res;
    }
}
