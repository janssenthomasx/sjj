/**
 * Module: module_992117
 * Original ID: 992117
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    var a = Object.assign  ||  function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
        }
    return e
},
i = "function"  ==  typeof Symbol  &&  "symbol"   == =  r(Symbol.iterator) ? function(e) {

    return r(e)
} : function(e) {

return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : r(e)
},
s = m(n(726587)),
o = m(n(396165)),
d = m(n(478090)),
l = c(n(907319)),
u = c(n(909847)),
_ = c(n(966481));

function c(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}

function m(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var h = function e(t, n, r, a, s) {

    return "object"   == =  (void 0   == =  t ? "undefined" : i(t))  &&  t ? "object"  ! ==   (void 0   == =  a ? "undefined" : i(a))  ||  a.normalize  &&  "function"  ==  typeof a.normalize ? a.normalize(t, n, r, e, s) : (Array.isArray(a) ? l.normalize : u.normalize)(a, t, n, r, e, s) : t
},
f = (l.default, s.default, u.default, o.default, d.default, function(e) {

    var t = {
    },
n = p(e);
return function e(r, o) {

    return "object"  ! ==   (void 0   == =  o ? "undefined" : i(o))  ||  o.denormalize  &&  "function"  ==  typeof o.denormalize ? null  ==  r ? r : o instanceof s.default ? function(e, t, n, r, s) {

        var o = r(e, t);
        if ("object"  ! ==   (void 0   == =  o ? "undefined" : i(o))  ||  null   == =  o) return o;
        var d = t.getId(o);
        if (s[t.key]  ||  (s[t.key] = {
        }), !s[t.key][d]) {

        var l = _.isImmutable(o) ? o : a({
        }, o);
    s[t.key][d] = l, s[t.key][d] = t.denormalize(l, n)
}
return s[t.key][d]
}(r, o, e, n, t) : o.denormalize(r, e) : (Array.isArray(o) ? l.denormalize : u.denormalize)(o, r, e)
}
}),
p = function(e) {

    var t = _.isImmutable(e);
    return function(n, r) {

        var a = r.key;
        return "object"   == =  (void 0   == =  n ? "undefined" : i(n)) ? n : t ? e.getIn([a, n.toString()]) : e[a][n]
    }
}
}
