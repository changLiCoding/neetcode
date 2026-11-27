class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if (s.length <= 1) return s.length;
        const chartSet = new Set();

        let l = 0;
        let maxLength = 0;

         for (let r = 0; r < s.length; r++) {
            while (chartSet.has(s[r])) {
                chartSet.delete(s[l]);
                l++;
            }

            chartSet.add(s[r]);
            maxLength = Math.max(maxLength, r - l + 1);
        }
        return maxLength;
    }
}
