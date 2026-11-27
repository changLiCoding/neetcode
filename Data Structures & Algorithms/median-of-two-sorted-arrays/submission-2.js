class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        const arr = (nums1.concat(nums2)).sort((a, b) => a - b);
        console.log(arr)

        if (arr.length % 2 === 0) {
            const mid = arr.length / 2

            return (arr[mid] + arr[mid - 1]) / 2
            
        } else {
            const mid = Math.floor(arr.length / 2);
            return arr[mid]
        }
    }
}
