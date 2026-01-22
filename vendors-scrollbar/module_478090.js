/**
 * Module: module_478090
 * Original ID: 478090
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var a,
i = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
s = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var r = t[n];
            r.enumerable = r.enumerable  ||  !1,
            r.configurable = !0,
            "value" in r  &&  (r.writable = !0),
            Object.defineProperty(e, r.key, r)
        }
}
return function(t, n, r) {

    return n  &&  e(t.prototype, n),
    r  &&  e(t, r),
    t
}
}(),
o = n(616842);

function d(e, t, n) {

    return t in e ? Object.defineProperty(e, t, {

        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
e
}
var l = function(e) {

    function t() {

        return function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t),
    function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).apply(this, arguments))
}
return function(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function, not " + r(t));
    e.prototype = Object.create(t  &&  t.prototype, {

        constructor: {

            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}),
t  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
}(t, e),
s(t, [{

        key: "normalize",
        value: function(e, t, n, r, a) {

            var s = this;
            return Object.keys(e).reduce((function(t, n, o) {

                var l = e[n];
                return null  !=  l ? i({
                }, t, d({
            }, n, s.normalizeValue(l, e, n, r, a))) : t
    }), {
})
}
}, {

key: "denormalize",
value: function(e, t) {

    var n = this;
    return Object.keys(e).reduce((function(r, a) {

        var s = e[a];
        return i({
        }, r, d({
    }, a, n.denormalizeValue(s, t)))
}), {
})
}
}]),
t
}(((a = o)  &&  a.__esModule ? a : {

default: a
}).default);
t.default = l
}
