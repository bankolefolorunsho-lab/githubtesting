// test.js
const add = require('./index');

if (add(2, 2) !== 4) {
  throw new Error('Test Failed: 2 + 2 did not equal 4');
} else {
  console.log('Test Passed: 2 + 2 equals 4');
  process.exit(0);
}