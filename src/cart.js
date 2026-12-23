// Pure JS business logic: the part of a React Native app you can unit test fast.
function cartTotal(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
module.exports = { cartTotal };
