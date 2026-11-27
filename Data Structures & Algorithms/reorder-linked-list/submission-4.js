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

//           const arr = [];
//   let curr = head;
//   while (curr) {
//     arr.push(curr);
//     curr = curr.next
//   }

//   const mid = Math.floor((arr. length - 1) / 2);

//   const firstHalf = arr.slice(0, mid + 1);
//   const secHalf = arr.slice(mid + 1).reverse();
//   const res = []

//   for (let i = 0; i < firstHalf.length; i++) {
//     if (i === firstHalf.length - 1 && i === secHalf.length - 1) {
//       firstHalf[i].next = secHalf[i];
//       secHalf[i].next = null;
//     } else if (i === firstHalf.length - 1) {
//         firstHalf[i].next = null;
//     } else  {
//       firstHalf[i].next = secHalf[i];
//       secHalf[i].next = firstHalf[i + 1];
//     }
//   }
//   return firstHalf[0];

//   let slow = head, fast = head.next;

//   while (fast && fast.next) {
//     slow = slow.next;
//     fast = fast.next.next
//   }

//   let curr = slow.next;
//   let prev = (slow.next = null);
//   while (curr) {
//     const temp = curr.next;
//     curr.next = prev;
//     prev = curr;
//     curr = temp
//   }

//   let first = head;
//   curr = prev;

//   while (curr) {
//     const temp1 = first.next;
//     const temp2 = curr.next;
//     first.next = curr;
//     curr.next = temp1;
//     first = temp1;
//     curr = temp2;
//   }

  if (!head || !head.next) return head;

  // 1. Find middle
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // 2. Reverse second half
  let curr = slow.next;
  let prev = null;
  while (curr) {
    const temp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = temp;
  }
  slow.next = null; // cut first half

  // 3. Merge two halves
  let first = head;
  let second = prev; // head of reversed half
  while (second) {
    let tmp1 = first.next;
    let tmp2 = second.next;

    first.next = second;
    second.next = tmp1;

    first = tmp1;
    second = tmp2;
  }

  return head;
    }
}
