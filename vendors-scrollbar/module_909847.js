/**
 * Module: module_909847
 * Original ID: 909847
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.denormalize = t.normalize = void 0;
var r = function() {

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
a = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}(n(966481));
var s = function(e, t, n, r, i, s) {

    var o = a({
    }, t);
return Object.keys(e).forEach((function(n) {

    var r = e[n],
    a = i(t[n], t, n, r, s);
    null  ==  a ? delete o[n] : o[n] = a
})),
o
};
t.normalize = s;
var o = function(e, t, n) {

    if (i.isImmutable(t)) return i.denormalizeImmutable(e, t, n);
    var r = a({
    }, t);
return Object.keys(e).forEach((function(t) {

    r[t]  &&  (r[t] = n(r[t], e[t]))
})),
r
};
t.denormalize = o;
var d = function() {

    function e(t) {

        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, e),
    this.define(t)
}
return r(e, [{

        key: "define",
        value: function(e) {

            this.schema = Object.keys(e).reduce((function(t, n) {

                var r = e[n];
                return a({
                }, t, function(e, t, n) {

                return t in e ? Object.defineProperty(e, t, {

                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
        }({
    }, n, r))
}), this.schema  ||  {
})
}
}, {

key: "normalize",
value: function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return s.apply(void 0, [this.schema].concat(t))
}
}, {

key: "denormalize",
value: function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return o.apply(void 0, [this.schema].concat(t))
}
}]),
e
}();
t.default = d
}
