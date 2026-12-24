'use strict';

// 1. var is hoisted, but its value is not: it starts as undefined
console.log('1 var before declaration:', typeof a);
var a = 1;
console.log('1 var after declaration:', a);

// 2. function declarations are hoisted whole (name + body)
console.log('2 call before declaration:', greet());
function greet() {
  return 'hi from greet';
}

// 3. function expressions behave like var: the name exists, the function does not
console.log('3 expression before assignment:', typeof notYet);
var notYet = function () {
  return 'never printed';
};

// 4. let and const are hoisted too, but uninitialised: that is the TDZ
try {
  console.log(b);
} catch (err) {
  console.log('4 let before declaration:', err.name);
}
let b = 2;
console.log('4 let after declaration:', b);

// 5. the TDZ ends exactly at the declaration line
{
  const before = () => c;
  try {
    before();
  } catch (err) {
    console.log('5 closure reading before init:', err.name);
  }
  let c = 3;
  console.log('5 closure reading after init:', before());
}
