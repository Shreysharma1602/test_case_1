/**
 * Demo Calculator Module
 * This file contains various mathematical functions for testing the test case generator
 */

class Calculator {
  /**
   * Adds two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Sum of the two numbers
   */
  add(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    return a + b;
  }

  /**
   * Subtracts the second number from the first
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Difference of the two numbers
   */
  subtract(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    return a - b;
  }

  /**
   * Multiplies two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Product of the two numbers
   */
  multiply(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    return a * b;
  }

  /**
   * Divides the first number by the second
   * @param {number} a - First number (dividend)
   * @param {number} b - Second number (divisor)
   * @returns {number} Quotient of the division
   * @throws {Error} When divisor is zero
   */
  divide(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    if (b === 0) {
      throw new Error('Division by zero is not allowed');
    }
    return a / b;
  }

  /**
   * Calculates the power of a number
   * @param {number} base - The base number
   * @param {number} exponent - The exponent
   * @returns {number} The result of base raised to the power of exponent
   */
  power(base, exponent) {
    if (typeof base !== 'number' || typeof exponent !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    return Math.pow(base, exponent);
  }

  /**
   * Calculates the square root of a number
   * @param {number} num - The number to find the square root of
   * @returns {number} The square root of the number
   * @throws {Error} When the number is negative
   */
  sqrt(num) {
    if (typeof num !== 'number') {
      throw new Error('Argument must be a number');
    }
    if (num < 0) {
      throw new Error('Cannot calculate square root of negative number');
    }
    return Math.sqrt(num);
  }

  /**
   * Calculates the factorial of a number
   * @param {number} num - The number to calculate factorial for
   * @returns {number} The factorial of the number
   * @throws {Error} When the number is negative
   */
  factorial(num) {
    if (typeof num !== 'number') {
      throw new Error('Argument must be a number');
    }
    if (num < 0) {
      throw new Error('Cannot calculate factorial of negative number');
    }
    if (num === 0 || num === 1) {
      return 1;
    }
    return num * this.factorial(num - 1);
  }

  /**
   * Calculates the percentage of a number
   * @param {number} value - The value to calculate percentage of
   * @param {number} total - The total value
   * @returns {number} The percentage value
   */
  percentage(value, total) {
    if (typeof value !== 'number' || typeof total !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    if (total === 0) {
      throw new Error('Total cannot be zero');
    }
    return (value / total) * 100;
  }

  /**
   * Rounds a number to a specified number of decimal places
   * @param {number} num - The number to round
   * @param {number} decimals - Number of decimal places
   * @returns {number} The rounded number
   */
  round(num, decimals = 0) {
    if (typeof num !== 'number' || typeof decimals !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    const factor = Math.pow(10, decimals);
    return Math.round(num * factor) / factor;
  }

  /**
   * Validates if a number is prime
   * @param {number} num - The number to check
   * @returns {boolean} True if the number is prime, false otherwise
   */
  isPrime(num) {
    if (typeof num !== 'number') {
      throw new Error('Argument must be a number');
    }
    if (num < 2) {
      return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        return false;
      }
    }
    return true;
  }

  /**
   * Calculates the greatest common divisor of two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} The greatest common divisor
   */
  gcd(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }

  /**
   * Calculates the least common multiple of two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} The least common multiple
   */
  lcm(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Both arguments must be numbers');
    }
    return Math.abs(a * b) / this.gcd(a, b);
  }
}

// Export the Calculator class
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Calculator;
} else if (typeof window !== 'undefined') {
  window.Calculator = Calculator;
} 