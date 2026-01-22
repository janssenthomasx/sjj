/**
 * Module: module_F63i
 * Original ID: F63i
 */

function(A, t) {

    var e,
    g,
    I = A.exports = {
    };

function i() {

    throw new Error("setTimeout has not been defined")
}

function o() {

    throw new Error("clearTimeout has not been defined")
}

function r(A) {

    if (e   == =  setTimeout) return setTimeout(A, 0);
    if ((e   == =  i  ||  !e)  &&  setTimeout) return e = setTimeout,
    setTimeout(A, 0);
    try {

        return e(A, 0)
    } catch (t) {

    try {

        return e.call(null, A, 0)
    } catch (t) {

    return e.call(this, A, 0)
}
}
}! function() {

try {

    e = "function"  ==  typeof setTimeout ? setTimeout : i
} catch (A) {

e = i
}
try {

    g = "function"  ==  typeof clearTimeout ? clearTimeout : o
} catch (A) {

g = o
}
}();
var C,
n = [],
s = !1,
a = -1;

function B() {

    s  &&  C  &&  (s = !1, C.length ? n = C.concat(n) : a = -1, n.length  &&  E())
}

function E() {

    if (!s) {

        var A = r(B);
        s = !0;
        for (var t = n.length; t;) {

            for (C = n, n = []; ++a < t;) C  &&  C[a].run();
            a = -1,
            t = n.length
        }
    C = null,
    s = !1,
    function(A) {

        if (g   == =  clearTimeout) return clearTimeout(A);
        if ((g   == =  o  ||  !g)  &&  clearTimeout) return g = clearTimeout,
        clearTimeout(A);
        try {

            return g(A)
        } catch (t) {

        try {

            return g.call(null, A)
        } catch (t) {

        return g.call(this, A)
    }
}
}(A)
}
}

function Q(A, t) {

    this.fun = A,
    this.array = t
}

function c() {
}
I.nextTick = function(A) {

    var t = new Array(arguments.length - 1);
    if (arguments.length > 1)
    for (var e = 1; e < arguments.length; e++) t[e - 1] = arguments[e];
    n.push(new Q(A, t)),
    1  ! ==   n.length  ||  s  ||  r(E)
},
Q.prototype.run = function() {

    this.fun.apply(null, this.array)
},
I.title = "browser",
I.browser = !0,
I.env = {
},
I.argv = [],
I.version = "",
I.versions = {
},
I.on = c,
I.addListener = c,
I.once = c,
I.off = c,
I.removeListener = c,
I.removeAllListeners = c,
I.emit = c,
I.prependListener = c,
I.prependOnceListener = c,
I.listeners = function(A) {

    return []
},
I.binding = function(A) {

    throw new Error("process.binding is not supported")
},
I.cwd = function() {

    return "/"
},
I.chdir = function(A) {

    throw new Error("process.chdir is not supported")
},
I.umask = function() {

    return 0
}
}
