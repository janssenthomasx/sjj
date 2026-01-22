/**
 * Module: module_535133
 * Original ID: 535133
 */

(e, n, t) => {

    "use strict";
    var r = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = i(t(975820)),
o = i(t(701001));

function i(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    a = new WeakMap;
    return (i = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? a : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
})(e, n)
}

function l(e) {

    return (0, o.default)((0, o.withWarn)(e))
}
var c = a.default;
c.info = function(e) {

    return (0, o.default)((0, o.withInfo)(e))
},
c.success = function(e) {

    return (0, o.default)((0, o.withSuccess)(e))
},
c.error = function(e) {

    return (0, o.default)((0, o.withError)(e))
},
c.warning = l,
c.warn = l,
c.confirm = function(e) {

    return (0, o.default)((0, o.withConfirm)(e))
},
c.destroyAll = function() {

    for (; a.destroyFns.length;) {

        var e = a.destroyFns.pop();
        e  &&  e()
    }
},
c.config = o.globalConfig;
n.default = c
}
