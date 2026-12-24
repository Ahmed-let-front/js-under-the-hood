'use strict';

// The same account, written the four ways JavaScript allows.

// 1. Factory function: privacy comes from the closure.
function createAccount(owner) {
  let balance = 0;
  return {
    owner,
    deposit(n) { return (balance += n); },
    get balance() { return balance; }
  };
}

// 2. Constructor function with new: methods are shared on the prototype.
function Account(owner) {
  this.owner = owner;
  this._balance = 0;
}
Account.prototype.deposit = function (n) { return (this._balance += n); };

// 3. class: same mechanism, real privacy with #.
class BankAccount {
  #balance = 0;
  constructor(owner) { this.owner = owner; }
  deposit(n) { return (this.#balance += n); }
  get balance() { return this.#balance; }
}

// 4. Object.create: the prototype is handed over directly.
const accountProto = {
  deposit(n) { return (this._balance += n); },
  get balance() { return this._balance; }
};

const a1 = createAccount('Ahmed');
const a2 = new Account('Ahmed');
const a3 = new BankAccount('Ahmed');
const a4 = Object.create(accountProto);
a4._balance = 0;

console.log('1 factory   :', a1.deposit(100), '| own keys:', Object.keys(a1));
console.log('2 constructor:', a2.deposit(100), '| _balance reachable from outside?', '_balance' in a2, '| method shared?', a2.deposit === Account.prototype.deposit);
console.log('3 class     :', a3.deposit(100), '| own keys:', Object.keys(a3), '| typeof class:', typeof BankAccount);
console.log('4 create    :', a4.deposit(100), '| prototype is the object we passed?', Object.getPrototypeOf(a4) === accountProto);

// A class is still a function, and its methods are still on the prototype.
console.log('5 class is a function, method on prototype:', typeof BankAccount, BankAccount.prototype.deposit !== undefined);
console.log('6 instanceof:', a2 instanceof Account, a3 instanceof BankAccount);

// extends Error is the inheritance you actually write.
class HttpError extends Error {
  #status;
  static fromResponse(message, status) { return new HttpError(message, status); }
  constructor(message, status) {
    super(message);
    this.name = 'HttpError';
    this.#status = status;
  }
  get status() { return this.#status; }
}
const err = new HttpError('not found', 404);
console.log('7 extends Error:', err.name, err.status, err.message, '| is Error?', err instanceof Error, '| static:', HttpError.fromResponse('boom', 500).status);

// Lexical this: an arrow keeps the this of the place it was written.
const counter = {
  count: 0,
  broken() { let seen; [1].map(function () { seen = this; }); return seen; },
  fixed() { let seen; [1].map(() => { seen = this; }); return seen; }
};
console.log('8 regular fn inside a method, this is undefined?', counter.broken() === undefined);
console.log('9 arrow inside a method, this is the object?', counter.fixed() === counter);
const obj = { n: 1 };
const arrow = () => obj.n;
console.log('10 call cannot rebind an arrow:', arrow.call({ n: 2 }));
