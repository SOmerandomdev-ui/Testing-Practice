import { Capitalize, ReverseString, Calculator, CaesarCipher, AnalyzeArray} from "../src/index.js"

test("Capitalizes the first letter", () => {
    expect(Capitalize('hello')).toBe("Hello")
})

test("Reverses a String", () => {
    expect(ReverseString("hello")).toBe("olleh")
})

test("Adds two numbers", () => {
    expect(Calculator(1, 2, "add")).toBe (3)
})

test("Adds two decimals", () => {
    expect(Calculator(1.1, 2.3, "add")).toBeCloseTo(3.4)
})

test("Subtracts two numbers", () => {
    expect(Calculator(1, 2, "subtract")).toBe(-1)
})

test("Multiplies two numbers", () => {
    expect(Calculator(1, 2, "multiply")).toBe(2)
})

test("Divides two numbers", () => {
    expect(Calculator(1, 2, "divide")).toBeCloseTo(0.5)
})

test("Shift 3 letters", () => {
    expect(CaesarCipher("xyz", 3)).toBe("abc")
})

test("Shift Capitalization", () => {
    expect(CaesarCipher("HeLLo", 3)).toBe("KhOOr")
})

test("Shift Capitalization and Punctuation", () => {
    expect(CaesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!")
})

test("return correct object", () => {
    expect(AnalyzeArray([1,8,3,4,2,6])).toEqual(
        {
            average: 4,
            min: 1,
            max: 8,
            length: 6
        }
    )
})