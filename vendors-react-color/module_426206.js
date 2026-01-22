/**
 * Module: module_426206
 * Original ID: 426206
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "Field", {

    enumerable: !0,
    get: function() {

        return i.default
    }
}),
Object.defineProperty(t, "FormProvider", {

    enumerable: !0,
    get: function() {

        return s.FormProvider
    }
}),
Object.defineProperty(t, "List", {

    enumerable: !0,
    get: function() {

        return l.default
    }
}),
t.default = void 0,
Object.defineProperty(t, "useForm", {

    enumerable: !0,
    get: function() {

        return u.default
    }
});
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
i = r(n(991466)),
l = r(n(91436)),
u = r(n(453847)),
c = r(n(108566)),
s = n(188211);
var f = o.forwardRef(c.default);
f.FormProvider = s.FormProvider,
f.Field = i.default,
f.List = l.default,
f.useForm = u.default;
t.default = f
}
