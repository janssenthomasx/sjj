/**
 * Module: module_907319
 * Original ID: 907319
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.denormalize = t.normalize = void 0;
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
s = n(616842),
o = (a = s)  &&  a.__esModule ? a : {

    default: a
};
var d = function(e) {

    if (Array.isArray(e)  &&  e.length > 1) throw new Error("Expected schema definition to be a single schema, but found " + e.length + ".");
    return e[0]
},
l = function(e) {

    return Array.isArray(e) ? e : Object.keys(e).map((function(t) {

        return e[t]
    }))
},
u = (t.normalize = function(e, t, n, r, a, i) {

    return e = d(e), l(t).map((function(t, s) {

        return a(t, n, r, e, i)
    }))
}, t.denormalize = function(e, t, n) {

return e = d(e), t  &&  t.map ? t.map((function(t) {

    return n(t, e)
})) : t
}, function(e) {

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
}), t  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
}(t, e), i(t, [{

    key: "normalize",
    value: function(e, t, n, r, a) {

        var i = this;
        return l(e).map((function(e, s) {

            return i.normalizeValue(e, t, n, r, a)
        })).filter((function(e) {

        return null  !=  e
    }))
}
}, {

key: "denormalize",
value: function(e, t) {

    var n = this;
    return e  &&  e.map ? e.map((function(e) {

        return n.denormalizeValue(e, t)
    })) : e
}
}]), t
}(o.default));
t.default = u
}
