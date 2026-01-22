/**
 * Module: module_694285
 * Original ID: 694285
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(336441)),
l = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
c = r(t(420020)),
s = r(t(627652));
var u = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
d = function(e, n) {

    var t = e.ellipsis,
    r = e.rel,
    a = u(e, ["ellipsis", "rel"]);
    (0, c.default)("object"  ! ==   (0, i.default)(t), "Typography.Link", "`ellipsis` only supports boolean value.");
    var d = l.useRef(null);
    l.useImperativeHandle(n, (function() {

        var e;
        return null   == =  (e = d.current)  ||  void 0   == =  e ? void 0 : e.contentRef.current
    }));
var f = (0, o.default)((0, o.default)({
}, a), {

rel: void 0   == =  r  &&  "_blank"   == =  a.target ? "noopener noreferrer" : r
});
return delete f.navigate,
l.createElement(s.default, (0, o.default)({
}, f, {

ref: d,
ellipsis: !!t,
component: "a"
}))
};
n.default = l.forwardRef(d)
}
