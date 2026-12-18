var a = /x/
var b = a.test("x") ? /y/ : /z/
var c = b
console.log(a, b, c)
