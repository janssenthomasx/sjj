/**
 * Module: module_641087
 * Original ID: 641087
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = t.value,
    r = t.getEntityByValue,
    l = t.getEntityByKey,
    u = t.treeConduction,
    c = t.showCheckedStrategy,
    s = t.conductKeyEntities,
    f = t.getLabelProp;
    return a.useMemo((function() {

        var t = e;
        u  &&  (t = (0, i.formatStrategyKeys)(e.map((function(e) {

            var t = r(e);
            return t ? t.key : e
        })), c, s).map((function(e) {

        var t = l(e);
        return t ? t.data.value : e
    })));
return (0, o.getRawValueLabeled)(t, n, r, f)
}), [e, n, u, c, r])
};
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
o = n(124994),
i = n(648358)
}
