/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
     const vals = [];

     for (let list of lists) {
        while (list) {
            vals.push(list.val);
            list = list.next;
        }
     }

     vals.sort((a, b) => a - b);

     const dummy = {val: 0, next: null};

     let curr = dummy;

    vals.forEach((val, index) => {
        const newNode = new ListNode(val);
        curr.next = newNode;
        curr = curr.next;
        if (index === vals.length - 1) {
            newNode.next = null;
        }
    });

    return dummy.next;
    }
}
