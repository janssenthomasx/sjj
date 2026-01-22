/**
 * Module: module_91436
 * Original ID: 91436
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = r(n(34197)),
l = function(e, t) {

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
u = r(n(948284)),
c = r(n(156839)),
s = r(n(991466)),
f = n(880593);
t.default = function(e) {

    var t = e.name,
    n = e.initialValue,
    r = e.children,
    a = e.rules,
    d = e.validateTrigger,
    p = l.useContext(c.default),
    v = l.useRef({

        keys: [],
        id: 0
    }).current;
if ("function"  !=  typeof r) return (0, u.default)(!1, "Form.List only accepts function as children."),
null;
var h = (0, f.getNamePath)(p.prefixName)  ||  [],
y = [].concat((0, i.default)(h), (0, i.default)((0, f.getNamePath)(t)));
return l.createElement(c.default.Provider, {

    value: (0, o.default)((0, o.default)({
    }, p), {
}, {

prefixName: y
})
}, l.createElement(s.default, {

name: [],
shouldUpdate: function(e, t, n) {

    return "internal"  ! ==   n.source  &&  e  ! ==   t
},
rules: a,
validateTrigger: d,
initialValue: n,
isList: !0
}, (function(e, t) {

var n = e.value,
a = void 0   == =  n ? [] : n,
o = e.onChange,
l = p.getFieldValue,
u = function() {

    return l(y  ||  [])  ||  []
},
c = {

    add: function(e, t) {

        var n = u();
        t  >=  0  &&  t  <=  n.length ? (v.keys = [].concat((0, i.default)(v.keys.slice(0, t)), [v.id], (0, i.default)(v.keys.slice(t))), o([].concat((0, i.default)(n.slice(0, t)), [e], (0, i.default)(n.slice(t))))) : (v.keys = [].concat((0, i.default)(v.keys), [v.id]), o([].concat((0, i.default)(n), [e]))), v.id  +=  1
    },
remove: function(e) {

    var t = u(),
    n = new Set(Array.isArray(e) ? e : [e]);
    n.size  <=  0  ||  (v.keys = v.keys.filter((function(e, t) {

        return !n.has(t)
    })), o(t.filter((function(e, t) {

    return !n.has(t)
}))))
},
move: function(e, t) {

    if (e  ! ==   t) {

        var n = u();
        e < 0  ||  e  >=  n.length  ||  t < 0  ||  t  >=  n.length  ||  (v.keys = (0, f.move)(v.keys, e, t), o((0, f.move)(n, e, t)))
    }
}
},
s = a  ||  [];
return Array.isArray(s)  ||  (s = []), r(s.map((function(e, t) {

    var n = v.keys[t];
    return void 0   == =  n  &&  (v.keys[t] = v.id, n = v.keys[t], v.id  +=  1), {

        name: t,
        key: n,
        isListField: !0
    }
})), c, t)
})))
}
}
