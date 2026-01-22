/**
 * Module: module_82659
 * Original ID: 82659
 */

(A, t, e) => {

    var r = e(37331),
    n = e(877916),
    i = e(96835),
    o = /^[-+]0x[0-9a-f]+$/i,
    a = /^0b[01]+$/i,
    g = /^0o[0-7]+$/i,
    I = parseInt;
    A.exports = function(A) {

        if ("number"  ==  typeof A) return A;
        if (i(A)) return NaN;
        if (n(A)) {

            var t = "function"  ==  typeof A.valueOf ? A.valueOf() : A;
            A = n(t) ? t + "" : t
        }
    if ("string"  !=  typeof A) return 0   == =  A ? A : +A;
    A = r(A);
    var e = a.test(A);
    return e  ||  g.test(A) ? I(A.slice(2), e ? 2 : 8) : o.test(A) ? NaN : +A
}
}
