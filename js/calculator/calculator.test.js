const calc = require("./calculator");

describe("calculator.divide", () => {
  test("divide 10 / 2 = 5", () => {
    expect(calc.divide(10, 2)).toBe(5);
  });

  test("lanza error al dividir entre 0", () => {
    expect(() => calc.divide(5, 0)).toThrow("Cannot divide by zero");
  });
});

describe("calculator.multiply", () => {
  test("6 * 7 = 42", () => {
    expect(calc.multiply(6, 7)).toBe(42);
  });

  test("cualquier número * 0 = 0", () => {
    expect(calc.multiply(123, 0)).toBe(0);
  });
});
