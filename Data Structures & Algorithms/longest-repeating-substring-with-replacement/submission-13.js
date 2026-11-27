class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        if (k >= s.length ) return s.length;
        const charMap = new Map();
        let maxLen = 0;

        let l = 0;

        for (let r = 0; r < s.length; r++) {
            charMap.set(s[r], (charMap.get(s[r]) || 0) + 1);
            console.log(charMap)

            let maxFreq = Math.max(...charMap.values());
            while ((r - l + 1) - maxFreq > k ) {

                charMap.set(s[l], charMap.get(s[l]) - 1)                

                l++
                console.log("charMap in loop: ", charMap)
            } 

            maxLen = Math.max(maxLen, r - l + 1);
        }


        return maxLen
    }
}
