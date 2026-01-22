/**
 * Module: module_683594
 * Original ID: 683594
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.visible,
    n = e.setTriggerVisible,
    r = e.triggerRef,
    a = e.menuRef,
    i = e.onVisibleChange,
    s = e.autoFocus,
    f = o.useRef(!1),
    d = function() {

        var e,
        a,
        o,
        l;
        t  &&  r.current  &&  (null   == =  (e = r.current)  ||  void 0   == =  e  ||  null   == =  (a = e.triggerRef)  ||  void 0   == =  a  ||  null   == =  (o = a.current)  ||  void 0   == =  o  ||  null   == =  (l = o.focus)  ||  void 0   == =  l  ||  l.call(o), n(!1), "function"  ==  typeof i  &&  i(!1))
    },
p = function() {

    var e,
    t;
    null   == =  (e = a.current)  ||  void 0   == =  e  ||  null   == =  (t = e.focus)  ||  void 0   == =  t  ||  t.call(e),
    f.current = !0
},
v = function(e) {

    var t;
    switch (e.keyCode) {

        case u:
        d();
        break;
        case c:
        !f.current  &&  (null   == =  (t = a.current)  ||  void 0   == =  t ? void 0 : t.focus) ? (e.preventDefault(), p()) : d()
    }
};
o.useEffect((function() {

    return t ? (window.addEventListener("keydown", v), s  &&  (0, l.default)(p, 3), function() {

        window.removeEventListener("keydown", v), f.current = !1
    }) : function() {

    f.current = !1
}
}), [t])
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
i = r(n(730722)),
l = r(n(967297));
var u = i.default.ESC,
c = i.default.TAB
}
