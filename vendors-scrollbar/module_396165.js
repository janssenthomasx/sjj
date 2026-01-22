/**
 * Module: module_396165
 * Original ID: 396165
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var a,
i = function() {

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
s = n(616842);
var o = function(e) {

    function t(e, n) {

        if (function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t), !n) throw new Error('Expected option "schemaAttribute" not found on UnionSchema.');
    return function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).call(this, e, n))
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
i(t, [{

        key: "normalize",
        value: function(e, t, n, r, a) {

            return this.normalizeValue(e, t, n, r, a)
        }
}, {

key: "denormalize",
value: function(e, t) {

    return this.denormalizeValue(e, t)
}
}]),
t
}(((a = s)  &&  a.__esModule ? a : {

default: a
}).default);
t.default = o
}
