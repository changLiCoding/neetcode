class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    isAlphanumeric(str) {
        if (!str) return false;
        const code = str.charCodeAt(0);

        return (code >= 65 && code <= 90) || (code >= 97 && code <= 122) || (code >= 48 && code <= 57)
    }

    isPalindrome(s) {
        let left = 0;
        let right = s.length - 1;

        while (left < right) {
            while (left < right && !this.isAlphanumeric(s[left])) {
                left++
            }

            while (left < right && !this.isAlphanumeric(s[right])) {
                right--
            }

            console.log('s[left]: ',s[left],'s[right]', s[right])

            if (s[left].toLowerCase() !== s[right].toLowerCase()) {
                return false
            }

            left++;
            right--;
        }

        return true
    }
}
