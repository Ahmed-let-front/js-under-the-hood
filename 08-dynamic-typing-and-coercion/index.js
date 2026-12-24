'use strict';

// Dynamic typing: the type belongs to the value, not to the variable
let value = 1;
console.log('1 type:', typeof value);
value = 'one';
console.log('2 same variable, new type:', typeof value);
value = null;
console.log('3 null is object, a known quirk:', typeof value);

// Weak typing: the engine coerces when an operator expects another type
console.log('4 number + string:', 1 + '1');
console.log('5 string - number:', '1' - 1);
console.log('6 array + object:', [] + {});
console.log('7 empty array to number:', Number([]));
console.log('8 empty object to number:', Number({}));

// == coerces, === does not
console.log('9 0 == "":', 0 == '');
console.log('10 0 == "0":', 0 == '0');
console.log('11 "" == "0":', '' == '0');
console.log('12 null == 0:', null == 0);
console.log('13 null == undefined:', null == undefined);
console.log('14 strict on the same pair:', 0 === '');

// NaN is the one value that is not equal to itself
console.log('15 NaN === NaN:', NaN === NaN, 'Object.is:', Object.is(NaN, NaN));

// Dynamic typing is what makes a single function accept anything at runtime
function describe(input) {
  return typeof input + ': ' + String(input);
}
console.log('16 same function, three types:', [1, 'a', true].map(describe).join(' | '));
