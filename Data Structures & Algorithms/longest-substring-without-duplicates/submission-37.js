class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const uniqChar = new Set();
        let max = 0;
        let l = 0;
        let r = 0;
        while (r < s.length) {
            while (uniqChar.has(s[r])) {
                uniqChar.delete(s[l])
                l++
            }
            uniqChar.add(s[r])
            max = Math.max(max, r - l + 1)
            r++
        }

        return max



        // let max = 0;
        // let l = 0;
        // let r = 0;
        // const charSet = new Set();
        // while (r < s.length) {
        //     while (charSet.has(s[r])) {
        //         charSet.delete(s[l])
        //         l++
        //     }
        //     charSet.add(s[r])
        //     max = Math.max(max, r - l + 1)
        //     r++
        // }
        // return max

        // const charSet = new Set();
        // let max = 0;
        // let l = 0;
        // for (let r = 0; r < s.length; r++) {
        //     while (charSet.has(s[r])) {
        //         charSet.delete(s[l])
        //         l++
        //     }

        //     charSet.add(s[r])
        //     max = Math.max(max, r - l + 1)
        // }
        // return max;


//   if (s.length <= 1) return s.length;

//   let l = 0;
//   let maxLength = 0;
//   const sSet = new Set();

//   for (let r = 0; r < s.length; r++) {
//     while(sSet.has(s[r])) {
//       sSet.delete(s[l]);
//       l++;
//     }
//     sSet.add(s[r]);
//     const currentLength = r - l + 1;
//     maxLength = Math.max(maxLength, currentLength);
//   }


//   return maxLength
        // let max = 0;
        // for (let i = 0; i < s.length; i++) {
        //     const charSet = new Set()
        //     for (let j = i; j < s.length; j++) {
        //         if (charSet.has(s[j])) break 
        //         charSet.add(s[j])
        //     }
        //     max = Math.max(max, charSet.size)
        // }
        // return max

        // let max = 0;
        // let left = 0
        // const charSet = new Set();
        // for (let right = 0; right < s.length; right++) {
        //     while (charSet.has(s[right])) {
        //         charSet.delete(s[left])
        //         left++
        //     }
        //     charSet.add(s[right]);
        //     max = Math.max(max, right - left + 1)
        // }
        // return max
    }
}
