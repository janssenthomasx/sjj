/**
 * Module: module_194766
 * Original ID: 194766
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
t = arguments.length > 1 ? arguments[1] : void 0,
n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
r = (0, o.default)(l(l({
}, e), {
}, {

_v6: !0
}), new Uint8Array(16));
if (r = (0, a.default)(r), t) {

    for (var u = 0; u < 16; u++) t[n + u] = r[u];
    return t
}
return (0, i.unsafeStringify)(r)
};
var i = n(549629),
o = u(n(455919)),
a = u(n(977546));

function u(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}

function s(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var r = Object.getOwnPropertySymbols(e);
        t  &&  (r = r.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, r)
}
return n
}

function l(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? s(Object(n), !0).forEach((function(t) {

        c(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function c(e, t, n) {

    return (t = function(e) {

        var t = function(e, t) {

            if ("object"  !=  r(e)  ||  !e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0  ! ==   n) {

                var i = n.call(e, t  ||  "default");
                if ("object"  !=  r(i)) return i;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
        return ("string"   == =  t ? String : Number)(e)
    }(e, "string");
return "symbol"  ==  r(t) ? t : t + ""
}(t)) in e ? Object.defineProperty(e, t, {

value: n,
enumerable: !0,
configurable: !0,
writable: !0
}) : e[t] = n,
e
}
}
