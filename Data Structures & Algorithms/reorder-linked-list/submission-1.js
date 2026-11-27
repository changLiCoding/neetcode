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
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
        // let curr = head;
        // const arr = [];
        // while (curr) {
        //     arr.push(curr);
        //     curr = curr.next;
        // }
        // const mid = Math.floor((0 + arr.length - 1) / 2);

        // const firstHalf = arr.slice(0, mid + 1);
        // const secHalf = (arr.slice(mid + 1)).reverse();


        // const res = []

        // for (let i = 0; i < firstHalf.length; i++) {

        //         res.push(firstHalf[i])
        //     if (secHalf?.[i]) {
        //         res.push(secHalf[i])
        //     }
        // }

        // console.log(res)

        // for (let i = 0; i < res.length; i++) {
        //     const node = res[i];
        //     console.log(node)
        //     if (i !== res.length - 1) {
        //         node.next = res[i + 1]
        //     } else {
        //         node.next = null;
        //     }
        //     console.log(node)
        // }

        // // console.log(res)

        // return res[0]

          const arr = [];
  let curr = head;
  while (curr) {
    arr.push(curr);
    curr = curr.next
  }

  const mid = Math.floor((arr. length - 1) / 2);

  const firstHalf = arr.slice(0, mid + 1);
  const secHalf = arr.slice(mid + 1).reverse();
  const res = []

  for (let i = 0; i < firstHalf.length; i++) {
    if (i === firstHalf.length - 1 && i === secHalf.length - 1) {
      firstHalf[i].next = secHalf[i];
      secHalf[i].next = null;
    } else if (i === firstHalf.length - 1) {
        firstHalf[i].next = null;
    } else  {
      firstHalf[i].next = secHalf[i];
      secHalf[i].next = firstHalf[i + 1];
    }
  }
  return firstHalf[0];
    }
}
