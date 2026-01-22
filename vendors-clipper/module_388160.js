/**
 * Module: module_388160
 * Original ID: 388160
 */

(A, t, e) => {

    var r = e(877916),
    n = e(879087),
    i = e(82659),
    o = Math.max,
    a = Math.min;
    A.exports = function(A, t, e) {

        var g,
        I,
        s,
        u,
        C,
        f,
        c = 0,
        l = !1,
        B = !1,
        Q = !0;
        if ("function"  !=  typeof A) throw new TypeError("Expected a function");

        function E(t) {

            var e = g,
            r = I;
            return g = I = void 0,
            c = t,
            u = A.apply(r, e)
        }

    function h(A) {

        var e = A - f;
        return void 0   == =  f  ||  e  >=  t  ||  e < 0  ||  B  &&  A - c  >=  s
    }

function p() {

    var A = n();
    if (h(A)) return d(A);
    C = setTimeout(p, function(A) {

        var e = t - (A - f);
        return B ? a(e, s - (A - c)) : e
    }(A))
}

function d(A) {

    return C = void 0,
    Q  &&  g ? E(A) : (g = I = void 0, u)
}

function y() {

    var A = n(),
    e = h(A);
    if (g = arguments, I = this, f = A, e) {

        if (void 0   == =  C) return function(A) {

            return c = A,
            C = setTimeout(p, t),
            l ? E(A) : u
        }(f);
    if (B) return clearTimeout(C),
    C = setTimeout(p, t),
    E(f)
}
return void 0   == =  C  &&  (C = setTimeout(p, t)),
u
}
return t = i(t)  ||  0,
r(e)  &&  (l = !!e.leading, s = (B = "maxWait" in e) ? o(i(e.maxWait)  ||  0, t) : s, Q = "trailing" in e ? !!e.trailing : Q),
y.cancel = function() {

    void 0  ! ==   C  &&  clearTimeout(C),
    c = 0,
    g = f = I = C = void 0
},
y.flush = function() {

    return void 0   == =  C ? u : d(n())
},
y
}
}
