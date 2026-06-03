import { calculateRectangleArea } from '../logic/rectangle.js';

export function runRectangleTests() {

  return [

    {
      name: 'Test 1',
      passed: calculateRectangleArea(5, 10) === 50,
    },

    {
      name: 'Test 2',
      passed: calculateRectangleArea(2, 8) === 16,
    },

    {
      name: 'Test 3',
      passed: calculateRectangleArea(7, 7) === 49,
    },

  ];

}