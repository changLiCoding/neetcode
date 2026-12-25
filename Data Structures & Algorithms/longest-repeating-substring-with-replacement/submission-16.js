class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        // if (k >= s.length ) return s.length;
        // let max = 0;
        // const charMap = new Map()
        // let l = 0;
        // for (let r = 0; r < s.length; r++) {
        //     charMap.set(s[r], (charMap.get(s[r]) || 0) + 1);
        //     const mostFreq = Math.max(...charMap.values());

        //     while (r - l + 1 - mostFreq > k) {
        //         charMap.set(s[l], charMap.get(s[l]) - 1)
        //         l++
        //     }
        //     max = Math.max(r - l + 1, max)
        // }
        // return max

        if (k >= s.length) return s.length
        let max = 0;
        const map = new Map()
        let l = 0;
        for (let r = 0; r < s.length; r++) {
            map.set(s[r], (map.get(s[r]) ?? 0) + 1 )
            const maxFreq = Math.max(...map.values());

            while (maxFreq + k < r - l + 1) {
                map.set(s[l], map.get(s[l]) - 1)
                l++
            }
            max = Math.max(max, r - l + 1)
        }
        return max


        // const charMap = new Map();
        // let maxLen = 0;

        // let l = 0;

        // for (let r = 0; r < s.length; r++) {
        //     charMap.set(s[r], (charMap.get(s[r]) || 0) + 1);
        //     console.log(charMap)

        //     let maxFreq = Math.max(...charMap.values());
        //     while ((r - l + 1) - maxFreq > k ) {
        //         console.log('l: ', l, 'r: ', r);
        //         charMap.set(s[l], charMap.get(s[l]) - 1)                

        //         l++
        //         console.log("charMap in loop: ", charMap)
        //     } 

        //     maxLen = Math.max(maxLen, r - l + 1);
        // }


        // return maxLen

//   const charMap = new Map();
//   let max = 0
//   let l = 0
//   for (let r = 0; r < s.length; r++) {
//     charMap.set(s[r], (charMap.get(s[r]) || 0) + 1);

//     const mostFreq = Math.max(...charMap.values());

//     while (r - l + 1 - mostFreq > k) {
//       charMap.set(s[l], charMap.get(s[l]) - 1 )
//       l++
//     }

//     max = Math.max(r - l + 1, max);
//   }
//   return max;

    }
}
