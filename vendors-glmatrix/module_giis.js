/**
 * Module: module_gIIS
 * Original ID: gIIS
 */

function(A, t, e) {

    (function(A, t) {

        ! function(A, e) {

            "use strict";
            if (!A.setImmediate) {

                var g, I = 1,
                i = {
                },
            o = !1,
            r = A.document,
            C = Object.getPrototypeOf  &&  Object.getPrototypeOf(A);
            C = C  &&  C.setTimeout ? C : A, "[object process]"   == =  {
            }.toString.call(A.process) ? g = function(A) {

            t.nextTick((function() {

                s(A)
            }))
    } : function() {

    if (A.postMessage  &&  !A.importScripts) {

        var t = !0,
        e = A.onmessage;
        return A.onmessage = function() {

            t = !1
        }, A.postMessage("", "*"), A.onmessage = e, t
}
}() ? function() {

var t = "setImmediate$" + Math.random() + "$",
e = function(e) {

    e.source   == =  A  &&  "string"  ==  typeof e.data  &&  0   == =  e.data.indexOf(t)  &&  s(+e.data.slice(t.length))
};
A.addEventListener ? A.addEventListener("message", e, !1) : A.attachEvent("onmessage", e), g = function(e) {

    A.postMessage(t + e, "*")
}
}() : A.MessageChannel ? function() {

var A = new MessageChannel;
A.port1.onmessage = function(A) {

    s(A.data)
}, g = function(t) {

A.port2.postMessage(t)
}
}() : r  &&  "onreadystatechange" in r.createElement("script") ? function() {

var A = r.documentElement;
g = function(t) {

    var e = r.createElement("script");
    e.onreadystatechange = function() {

        s(t), e.onreadystatechange = null, A.removeChild(e), e = null
    }, A.appendChild(e)
}
}() : g = function(A) {

setTimeout(s, 0, A)
}, C.setImmediate = function(A) {

"function"  !=  typeof A  &&  (A = new Function("" + A));
for (var t = new Array(arguments.length - 1), e = 0; e < t.length; e++) t[e] = arguments[e + 1];
var o = {

    callback: A,
    args: t
};
return i[I] = o, g(I), I++
}, C.clearImmediate = n
}

function n(A) {

    delete i[A]
}

function s(A) {

    if (o) setTimeout(s, 0, A);
    else {

        var t = i[A];
        if (t) {

            o = !0;
            try {

                ! function(A) {

                    var t = A.callback,
                    g = A.args;
                    switch (g.length) {

                        case 0:
                        t();
                        break;
                        case 1:
                        t(g[0]);
                        break;
                        case 2:
                        t(g[0], g[1]);
                        break;
                        case 3:
                        t(g[0], g[1], g[2]);
                        break;
                        default:
                        t.apply(e, g)
                    }
            }(t)
    } finally {

    n(A), o = !1
}
}
}
}
}("undefined"  ==  typeof self ? void 0   == =  A ? this : A : self)
}).call(this, e("fRV1"), e("F63i"))
}
