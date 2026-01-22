/**
 * Module: module_991466
 * Original ID: 991466
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(103002)),
l = r(n(446170)),
u = r(n(1244)),
c = r(n(34197)),
s = r(n(929216)),
f = r(n(447006)),
d = r(n(43994)),
p = r(n(556071)),
v = r(n(664245)),
h = r(n(502504)),
y = r(n(948284)),
m = C(n(304883)),
g = C(n(156839)),
b = n(374122),
w = n(908724),
k = n(880593);

function C(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (C = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, t)
}

function E(e, t, n, r, a, o) {

    return "function"  ==  typeof e ? e(t, n, "source" in o ? {

        source: o.source
    } : {
}) : r  ! ==   a
}
var x = function(e) {

    (0, p.default)(n, e);
    var t = (0, v.default)(n);

    function n(e) {

        var r;
        ((0, s.default)(this, n), (r = t.call(this, e)).state = {

            resetCount: 0
        }, r.cancelRegisterFunc = null, r.mounted = !1, r.touched = !1, r.dirty = !1, r.validatePromise = null, r.errors = [], r.cancelRegister = function() {

        var e = r.props,
        t = e.preserve,
        n = e.isListField;
        r.cancelRegisterFunc  &&  r.cancelRegisterFunc(n, t), r.cancelRegisterFunc = null
    }, r.getNamePath = function() {

    var e = r.props,
    t = e.name,
    n = e.fieldContext.prefixName,
    a = void 0   == =  n ? [] : n;
    return void 0  ! ==   t ? [].concat((0, c.default)(a), (0, c.default)(t)) : []
}, r.getRules = function() {

var e = r.props,
t = e.rules,
n = void 0   == =  t ? [] : t,
a = e.fieldContext;
return n.map((function(e) {

    return "function"  ==  typeof e ? e(a) : e
}))
}, r.refresh = function() {

r.mounted  &&  r.setState((function(e) {

    return {

        resetCount: e.resetCount + 1
    }
}))
}, r.onStoreChange = function(e, t, n) {

var a = r.props,
o = a.shouldUpdate,
i = a.dependencies,
l = void 0   == =  i ? [] : i,
u = a.onReset,
c = n.store,
s = r.getNamePath(),
f = r.getValue(e),
d = r.getValue(c),
p = t  &&  (0, k.containsNamePath)(t, s);
switch ("valueUpdate"   == =  n.type  &&  "external"   == =  n.source  &&  f  ! ==   d  &&  (r.touched = !0, r.dirty = !0, r.validatePromise = null, r.errors = []), n.type) {

    case "reset":
    if (!t  ||  p) return r.touched = !1, r.dirty = !1, r.validatePromise = null, r.errors = [], u  &&  u(), void r.refresh();
    break;
    case "setField":
    if (p) {

        var v = n.data;
        return "touched" in v  &&  (r.touched = v.touched), "validating" in v  &&  !("originRCField" in v)  &&  (r.validatePromise = v.validating ? Promise.resolve([]) : null), "errors" in v  &&  (r.errors = v.errors  ||  []), r.dirty = !0, void r.reRender()
    }
if (o  &&  !s.length  &&  E(o, e, c, f, d, n)) return void r.reRender();
break;
case "dependenciesUpdate":
if (l.map(k.getNamePath).some((function(e) {

    return (0, k.containsNamePath)(n.relatedFields, e)
}))) return void r.reRender();
break;
default:
if (p  ||  (!l.length  ||  s.length  ||  o)  &&  E(o, e, c, f, d, n)) return void r.reRender()
}!0   == =  o  &&  r.reRender()
}, r.validateRules = function(e) {

var t = r.getNamePath(),
n = r.getValue(),
a = Promise.resolve().then((function() {

    if (!r.mounted) return [];
    var o = r.props,
    i = o.validateFirst,
    l = void 0  ! ==   i  &&  i,
    u = o.messageVariables,
    c = (e  ||  {
    }).triggerName,
s = r.getRules();
c  &&  (s = s.filter((function(e) {

    var t = e.validateTrigger;
    return !t  ||  (0, b.toArray)(t).includes(c)
})));
var f = (0, w.validateRules)(t, n, s, e, l, u);
return f.catch((function(e) {

    return e
})).then((function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [];
r.validatePromise   == =  a  &&  (r.validatePromise = null, r.errors = e, r.reRender())
})), f
}));
return r.validatePromise = a, r.dirty = !0, r.errors = [], r.reRender(), a
}, r.isFieldValidating = function() {

return !!r.validatePromise
}, r.isFieldTouched = function() {

return r.touched
}, r.isFieldDirty = function() {

return r.dirty
}, r.getErrors = function() {

return r.errors
}, r.isListField = function() {

return r.props.isListField
}, r.isList = function() {

return r.props.isList
}, r.getMeta = function() {

return r.prevValidating = r.isFieldValidating(), {

    touched: r.isFieldTouched(),
    validating: r.prevValidating,
    errors: r.errors,
    name: r.getNamePath()
}
}, r.getOnlyChild = function(e) {

if ("function"  ==  typeof e) {

    var t = r.getMeta();
    return (0, u.default)((0, u.default)({
    }, r.getOnlyChild(e(r.getControlled(), t, r.props.fieldContext))), {
}, {

isFunction: !0
})
}
var n = (0, h.default)(e);
return 1   == =  n.length  &&  m.isValidElement(n[0]) ? {

    child: n[0],
    isFunction: !1
} : {

child: n,
isFunction: !1
}
}, r.getValue = function(e) {

var t = r.props.fieldContext.getFieldsValue,
n = r.getNamePath();
return (0, k.getValue)(e  ||  t(!0), n)
}, r.getControlled = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
},
t = r.props,
n = t.trigger,
a = t.validateTrigger,
o = t.getValueFromEvent,
i = t.normalize,
c = t.valuePropName,
s = t.getValueProps,
f = t.fieldContext,
d = void 0  ! ==   a ? a : f.validateTrigger,
p = r.getNamePath(),
v = f.getInternalHooks,
h = f.getFieldsValue,
y = v(g.HOOK_MARK).dispatch,
m = r.getValue(),
w = s  ||  function(e) {

    return (0, l.default)({
    }, c, e)
},
C = e[n],
E = (0, u.default)((0, u.default)({
}, e), w(m));
return E[n] = function() {

    var e;
    r.touched = !0, r.dirty = !0;
    for (var t = arguments.length, n = new Array(t), a = 0; a < t; a++) n[a] = arguments[a];
    e = o ? o.apply(void 0, n) : k.defaultGetValueFromEvent.apply(void 0, [c].concat(n)), i  &&  (e = i(e, m, h(!0))), y({

        type: "updateValue",
        namePath: p,
        value: e
    }), C  &&  C.apply(void 0, n)
}, (0, b.toArray)(d  ||  []).forEach((function(e) {

var t = E[e];
E[e] = function() {

    t  &&  t.apply(void 0, arguments);
    var n = r.props.rules;
    n  &&  n.length  &&  y({

        type: "validateField",
        namePath: p,
        triggerName: e
    })
}
})), E
}, e.fieldContext)  &&  (0, (0, e.fieldContext.getInternalHooks)(g.HOOK_MARK).initEntityValue)((0, d.default)(r));
return r
}
return (0, f.default)(n, [{

        key: "componentDidMount",
        value: function() {

            var e = this.props,
            t = e.shouldUpdate,
            n = e.fieldContext;
            if (this.mounted = !0, n) {

                var r = (0, n.getInternalHooks)(g.HOOK_MARK).registerField;
                this.cancelRegisterFunc = r(this)
            }!0   == =  t  &&  this.reRender()
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.cancelRegister(), this.mounted = !1
}
}, {

key: "reRender",
value: function() {

    this.mounted  &&  this.forceUpdate()
}
}, {

key: "render",
value: function() {

    var e, t = this.state.resetCount,
    n = this.props.children,
    r = this.getOnlyChild(n),
    a = r.child;
    return r.isFunction ? e = a : m.isValidElement(a) ? e = m.cloneElement(a, this.getControlled(a.props)) : ((0, y.default)(!a, "`children` of Field is not validate ReactElement."), e = a), m.createElement(m.Fragment, {

        key: t
    }, e)
}
}]),
n
}(m.Component);
x.contextType = g.default,
x.defaultProps = {

    trigger: "onChange",
    valuePropName: "value"
};
t.default = function(e) {

    var t = e.name,
    n = (0, i.default)(e, ["name"]),
    r = m.useContext(g.default),
    a = void 0  ! ==   t ? (0, k.getNamePath)(t) : void 0,
    l = "keep";
    return n.isListField  ||  (l = "_".concat((a  ||  []).join("_"))),
    m.createElement(x, (0, o.default)({

        key: l,
        name: a
    }, n, {

    fieldContext: r
}))
}
}
