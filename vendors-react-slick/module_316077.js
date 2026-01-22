/**
 * Module: module_316077
 * Original ID: 316077
 */

(e, t, r) => {

    "use strict";
    var a = r(283673),
    n = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(r(254694)),
u = function(e, t) {

    if (!t  &&  e  &&  e.__esModule) return e;
    if (null   == =  e  ||  "object"  !=  n(e)  &&  "function"  !=  typeof e) return {

        default: e
    };
var r = c(t);
if (r  &&  r.has(e)) return r.get(e);
var a = {

    __proto__: null
},
o = Object.defineProperty  &&  Object.getOwnPropertyDescriptor;
for (var u in e)
if ("default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)) {

var i = o ? Object.getOwnPropertyDescriptor(e, u) : null;
i  &&  (i.get  ||  i.set) ? Object.defineProperty(a, u, i) : a[u] = e[u]
}
return a.default = e,
r  &&  r.set(e, a),
a
}(r(304883)),
i = a(r(933182)),
l = a(r(443320));

function c(e) {

    if ("function"  !=  typeof WeakMap) return null;
    var t = new WeakMap,
    r = new WeakMap;
    return (c = function(e) {

        return e ? r : t
    })(e)
}
var f = function(e, t) {

    return u.createElement(l.default, (0, o.default)((0, o.default)({
    }, e), {
}, {

ref: t,
icon: i.default
}))
},
d = u.forwardRef(f);
t.default = d
}
