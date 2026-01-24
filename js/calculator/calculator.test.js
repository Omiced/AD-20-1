const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

test(`divide 4 / 2 to equal 2`, () => {
  expect(calculator.divide(4, 2)).toBe(2);
})

test("Probando que 4 x 2 es igual a 8 ", () => {
        expect(calculator.multiply(4,2)).toBe(8);
    })


describe("Implementando dos pruebas unitarias para la funcion multiply", () => {
    
    test("probando que 2 x 0 = 0" , () => {
        expect( calculator.multiply(2,0)).toBe(0);
    })

    test("Probando que si ingresamos dos strings devuelve undefined", () => {
        expect( calculator.multiply("hola","5")).toBeFalsy();
    })

})

test("Probando que una division exacta nos devuelve un valor flasy 0", () => {
        expect( calculator.divide(4,0)).toBeTruthy();
    })
