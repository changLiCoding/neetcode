class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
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


        const charSet = new Set();
        let l = 0;
        let max = 0;
        for (let r = 0; r < s.length; r++) {
            while (charSet.has(s[r])) {
                charSet.delete(s[l]);
                l++
            }
            charSet.add(s[r]);
            max = Math.max(max, r - l + 1);
        }
        return max
    }
}
