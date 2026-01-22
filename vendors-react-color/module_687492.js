/**
 * Module: module_687492
 * Original ID: 687492
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.className,
    n = e.index,
    r = e.children,
    a = e.colSpan,
    c = e.rowSpan,
    s = e.align,
    f = i.useContext(u.default),
    d = f.prefixCls,
    p = f.fixedInfoList[n];
    return i.createElement(l.default, (0, o.default)({

        className: t,
        index: n,
        component: "td",
        prefixCls: d,
        record: null,
        dataIndex: null,
        align: s,
        render: function() {

            return {

                children: r,
                props: {

                    colSpan: a,
                    rowSpan: c
                }
        }
}
}, p))
};
var o = r(n(564919)),
i = function(e, t) {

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
l = r(n(726073)),
u = r(n(111633))
}
