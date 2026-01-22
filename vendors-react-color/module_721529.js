/**
 * Module: module_721529
 * Original ID: 721529
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.columnKey,
    n = e.onColumnResize,
    r = o.useRef();
    return o.useEffect((function() {

        r.current  &&  n(t, r.current.offsetWidth)
    }), []),
o.createElement(i.default, {

    onResize: function(e) {

        var r = e.offsetWidth;
        n(t, r)
    }
}, o.createElement("td", {

ref: r,
style: {

    padding: 0,
    border: 0,
    height: 0
}
}, o.createElement("div", {

style: {

    height: 0,
    overflow: "hidden"
}
}, " ")))
};
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
i = r(n(922411))
}
