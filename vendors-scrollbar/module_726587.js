/**
 * Module: module_726587
 * Original ID: 726587
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var a = "function"  ==  typeof Symbol  &&  "symbol"   == =  r(Symbol.iterator) ? function(e) {

    return r(e)
} : function(e) {

return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : r(e)
},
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
o = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}(n(966481));
var d = function() {

    function e(t) {

        var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
        },
    r = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    };
if (function(e, t) {

    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}(this, e), !t  ||  "string"  !=  typeof t) throw new Error("Expected a string key for Entity, but found " + t + ".");
var a = r.idAttribute,
s = void 0   == =  a ? "id" : a,
d = r.mergeStrategy,
l = void 0   == =  d ? function(e, t) {

    return i({
    }, e, t)
} : d,
u = r.processStrategy,
_ = void 0   == =  u ? function(e) {

    return i({
    }, e)
} : u;
this._key = t,
this._getId = "function"  ==  typeof s ? s : function(e) {

    return function(t) {

        return o.isImmutable(t) ? t.get(e) : t[e]
    }
}(s),
this._idAttribute = s,
this._mergeStrategy = l,
this._processStrategy = _,
this.define(n)
}
return s(e, [{

        key: "define",
        value: function(e) {

            this.schema = Object.keys(e).reduce((function(t, n) {

                var r = e[n];
                return i({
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

key: "getId",
value: function(e, t, n) {

    return this._getId(e, t, n)
}
}, {

key: "merge",
value: function(e, t) {

    return this._mergeStrategy(e, t)
}
}, {

key: "normalize",
value: function(e, t, n, r, i) {

    var s = this,
    o = this._processStrategy(e, t, n);
    return Object.keys(this.schema).forEach((function(e) {

        if (o.hasOwnProperty(e)  &&  "object"   == =  a(o[e])) {

            var t = s.schema[e];
            o[e] = r(o[e], o, e, t, i)
        }
})), i(this, o, e, t, n), this.getId(e, t, n)
}
}, {

key: "denormalize",
value: function(e, t) {

    var n = this;
    return o.isImmutable(e) ? o.denormalizeImmutable(this.schema, e, t) : (Object.keys(this.schema).forEach((function(r) {

        if (e.hasOwnProperty(r)) {

            var a = n.schema[r];
            e[r] = t(e[r], a)
        }
})), e)
}
}, {

key: "key",
get: function() {

    return this._key
}
}, {

key: "idAttribute",
get: function() {

    return this._idAttribute
}
}]),
e
}();
t.default = d
}
