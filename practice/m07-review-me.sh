#!/usr/bin/env bash
# Builds ~/git-practice/review-me: a small pull request waiting for a description and a review.
#   main                       2 commits: README.md and order.js (a function that adds up an order)
#   feature/31-order-discount  1 commit on top of main: adds a discount to order.js
#                              (with a few things a reviewer would notice)
# Ends on the feature branch. Used in Lessons 7.3 and 7.4.
. "$(dirname "$0")/lib.sh"

new_practice_repo review-me

commit_file README.md "# Order helpers" "Add README"
cat > order.js <<'JS'
// Adds up the price of every item in an order.
function orderTotal(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price * item.quantity;
  }
  return total;
}

module.exports = { orderTotal };
JS
git add order.js && git commit -q -m "Add order total"

git switch -q -c feature/31-order-discount
cat > order.js <<'JS'
// Adds up the price of every item in an order.
// discount is a percentage, for example 10 for ten per cent.
function orderTotal(items, discount) {
  let total = 0;
  for (const item of items) {
    total = total + item.price * item.quantity;
  }
  console.log("total before discount", total);
  if (discount) {
    total = total - total * discount / 100;
  }
  return total;
}

module.exports = { orderTotal };
JS
git add order.js && git commit -q -m "Add discount to the order total" \
  -m "Customers with a voucher get a percentage off the whole order."

done_msg
