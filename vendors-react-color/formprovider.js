/**
 * Module: FormProvider
 * Original ID: 188211
 * Exports: FormProvider
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.FormProvider = void 0;
var o = r(n(446170)),
i = r(n(1244)),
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
}(n(304883));
var u = l.createContext({

    triggerFormChange: function() {
    },
triggerFormFinish: function() {
},
registerForm: function() {
},
unregisterForm: function() {
}
});
t.FormProvider = function(e) {

    var t = e.validateMessages,
    n = e.onFormChange,
    r = e.onFormFinish,
    a = e.children,
    c = l.useContext(u),
    s = l.useRef({
    });
return l.createElement(u.Provider, {

    value: (0, i.default)((0, i.default)({
    }, c), {
}, {

validateMessages: (0, i.default)((0, i.default)({
}, c.validateMessages), t),
triggerFormChange: function(e, t) {

    n  &&  n(e, {

        changedFields: t,
        forms: s.current
    }), c.triggerFormChange(e, t)
},
triggerFormFinish: function(e, t) {

    r  &&  r(e, {

        values: t,
        forms: s.current
    }), c.triggerFormFinish(e, t)
},
registerForm: function(e, t) {

    e  &&  (s.current = (0, i.default)((0, i.default)({
    }, s.current), {
}, (0, o.default)({
}, e, t))), c.registerForm(e, t)
},
unregisterForm: function(e) {

    var t = (0, i.default)({
    }, s.current);
delete t[e], s.current = t, c.unregisterForm(e)
}
})
}, a)
},
t.default = u
}
