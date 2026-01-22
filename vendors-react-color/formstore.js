/**
 * Module: FormStore
 * Original ID: 453847
 * Exports: FormStore
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.FormStore = void 0;
var o = r(n(33557)),
i = r(n(1244)),
l = r(n(103002)),
u = r(n(34197)),
c = r(n(929216)),
s = function(e, t) {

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
f = r(n(948284)),
d = n(156839),
p = n(910592),
v = r(n(152991)),
h = n(708494),
y = n(880593);
var m = t.FormStore = function e(t) {

    var n = this;
    (0, c.default)(this, e),
    this.formHooked = !1,
    this.subscribable = !0,
    this.store = {
    },
this.fieldEntities = [],
this.initialValues = {
},
this.callbacks = {
},
this.validateMessages = null,
this.preserve = null,
this.lastValidatePromise = null,
this.getForm = function() {

    return {

        getFieldValue: n.getFieldValue,
        getFieldsValue: n.getFieldsValue,
        getFieldError: n.getFieldError,
        getFieldsError: n.getFieldsError,
        isFieldsTouched: n.isFieldsTouched,
        isFieldTouched: n.isFieldTouched,
        isFieldValidating: n.isFieldValidating,
        isFieldsValidating: n.isFieldsValidating,
        resetFields: n.resetFields,
        setFields: n.setFields,
        setFieldsValue: n.setFieldsValue,
        validateFields: n.validateFields,
        submit: n.submit,
        getInternalHooks: n.getInternalHooks
    }
},
this.getInternalHooks = function(e) {

    return e   == =  d.HOOK_MARK ? (n.formHooked = !0, {

        dispatch: n.dispatch,
        initEntityValue: n.initEntityValue,
        registerField: n.registerField,
        useSubscribe: n.useSubscribe,
        setInitialValues: n.setInitialValues,
        setCallbacks: n.setCallbacks,
        setValidateMessages: n.setValidateMessages,
        getFields: n.getFields,
        setPreserve: n.setPreserve
    }) : ((0, f.default)(!1, "`getInternalHooks` is internal usage. Should not call directly."), null)
},
this.useSubscribe = function(e) {

    n.subscribable = e
},
this.setInitialValues = function(e, t) {

    n.initialValues = e  ||  {
    },
t  &&  (n.store = (0, y.setValues)({
}, e, n.store))
},
this.getInitialValue = function(e) {

    return (0, y.getValue)(n.initialValues, e)
},
this.setCallbacks = function(e) {

    n.callbacks = e
},
this.setValidateMessages = function(e) {

    n.validateMessages = e
},
this.setPreserve = function(e) {

    n.preserve = e
},
this.timeoutId = null,
this.warningUnhooked = function() {

    0
},
this.getFieldEntities = function() {

    return arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0] ? n.fieldEntities.filter((function(e) {

        return e.getNamePath().length
    })) : n.fieldEntities
},
this.getFieldsMap = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = new v.default;
    return n.getFieldEntities(e).forEach((function(e) {

        var n = e.getNamePath();
        t.set(n, e)
    })),
t
},
this.getFieldEntitiesForNamePathList = function(e) {

    if (!e) return n.getFieldEntities(!0);
    var t = n.getFieldsMap(!0);
    return e.map((function(e) {

        var n = (0, y.getNamePath)(e);
        return t.get(n)  ||  {

            INVALIDATE_NAME_PATH: (0, y.getNamePath)(e)
        }
}))
},
this.getFieldsValue = function(e, t) {

    if (n.warningUnhooked(), !0   == =  e  &&  !t) return n.store;
    var r = n.getFieldEntitiesForNamePathList(Array.isArray(e) ? e : null),
    a = [];
    return r.forEach((function(n) {

        var r, o = "INVALIDATE_NAME_PATH" in n ? n.INVALIDATE_NAME_PATH : n.getNamePath();
        if (e  ||  !(null   == =  (r = n.isListField)  ||  void 0   == =  r ? void 0 : r.call(n)))
        if (t) {

            var i = "getMeta" in n ? n.getMeta() : null;
            t(i)  &&  a.push(o)
        } else a.push(o)
})),
(0, y.cloneByNamePathList)(n.store, a.map(y.getNamePath))
},
this.getFieldValue = function(e) {

    n.warningUnhooked();
    var t = (0, y.getNamePath)(e);
    return (0, y.getValue)(n.store, t)
},
this.getFieldsError = function(e) {

    return n.warningUnhooked(),
    n.getFieldEntitiesForNamePathList(e).map((function(t, n) {

        return t  &&  !("INVALIDATE_NAME_PATH" in t) ? {

            name: t.getNamePath(),
            errors: t.getErrors()
        } : {

        name: (0, y.getNamePath)(e[n]),
        errors: []
    }
}))
},
this.getFieldError = function(e) {

    n.warningUnhooked();
    var t = (0, y.getNamePath)(e);
    return n.getFieldsError([t])[0].errors
},
this.isFieldsTouched = function() {

    n.warningUnhooked();
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
    var a,
    o = t[0],
    i = t[1],
    l = !1;
    0   == =  t.length ? a = null : 1   == =  t.length ? Array.isArray(o) ? (a = o.map(y.getNamePath), l = !1) : (a = null, l = o) : (a = o.map(y.getNamePath), l = i);
    var c = n.getFieldEntities(!0),
    s = function(e) {

        return e.isFieldTouched()
    };
if (!a) return l ? c.every(s) : c.some(s);
var f = new v.default;
a.forEach((function(e) {

    f.set(e, [])
})),
c.forEach((function(e) {

    var t = e.getNamePath();
    a.forEach((function(n) {

        n.every((function(e, n) {

            return t[n]   == =  e
        }))  &&  f.update(n, (function(t) {

        return [].concat((0, u.default)(t), [e])
    }))
}))
}));
var d = function(e) {

    return e.some(s)
},
p = f.map((function(e) {

    return e.value
}));
return l ? p.every(d) : p.some(d)
},
this.isFieldTouched = function(e) {

    return n.warningUnhooked(),
    n.isFieldsTouched([e])
},
this.isFieldsValidating = function(e) {

    n.warningUnhooked();
    var t = n.getFieldEntities();
    if (!e) return t.some((function(e) {

        return e.isFieldValidating()
    }));
var r = e.map(y.getNamePath);
return t.some((function(e) {

    var t = e.getNamePath();
    return (0, y.containsNamePath)(r, t)  &&  e.isFieldValidating()
}))
},
this.isFieldValidating = function(e) {

    return n.warningUnhooked(),
    n.isFieldsValidating([e])
},
this.resetWithFieldInitialValue = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
t = new v.default,
r = n.getFieldEntities(!0);
r.forEach((function(e) {

    var n = e.props.initialValue,
    r = e.getNamePath();
    if (void 0  ! ==   n) {

        var a = t.get(r)  ||  new Set;
        a.add({

            entity: e,
            value: n
        }), t.set(r, a)
}
}));
var a;
e.entities ? a = e.entities : e.namePathList ? (a = [], e.namePathList.forEach((function(e) {

    var n, r = t.get(e);
    r  &&  (n = a).push.apply(n, (0, u.default)((0, u.default)(r).map((function(e) {

        return e.entity
    }))))
}))) : a = r,
a.forEach((function(r) {

    if (void 0  ! ==   r.props.initialValue) {

        var a = r.getNamePath();
        if (void 0  ! ==   n.getInitialValue(a))(0, f.default)(!1, "Form already set 'initialValues' with path '".concat(a.join("."), "'. Field can not overwrite it."));
        else {

            var o = t.get(a);
            if (o  &&  o.size > 1)(0, f.default)(!1, "Multiple Field with path '".concat(a.join("."), "' set 'initialValue'. Can not decide which one to pick."));
            else if (o) {

                var i = n.getFieldValue(a);
                e.skipExist  &&  void 0  ! ==   i  ||  (n.store = (0, y.setValue)(n.store, a, (0, u.default)(o)[0].value))
            }
    }
}
}))
},
this.resetFields = function(e) {

    n.warningUnhooked();
    var t = n.store;
    if (!e) return n.store = (0, y.setValues)({
    }, n.initialValues),
n.resetWithFieldInitialValue(),
void n.notifyObservers(t, null, {

    type: "reset"
});
var r = e.map(y.getNamePath);
r.forEach((function(e) {

    var t = n.getInitialValue(e);
    n.store = (0, y.setValue)(n.store, e, t)
})),
n.resetWithFieldInitialValue({

    namePathList: r
}),
n.notifyObservers(t, r, {

    type: "reset"
})
},
this.setFields = function(e) {

    n.warningUnhooked();
    var t = n.store;
    e.forEach((function(e) {

        var r = e.name,
        a = (e.errors, (0, l.default)(e, ["name", "errors"])),
        o = (0, y.getNamePath)(r);
        "value" in a  &&  (n.store = (0, y.setValue)(n.store, o, a.value)), n.notifyObservers(t, [o], {

            type: "setField",
            data: e
        })
}))
},
this.getFields = function() {

    return n.getFieldEntities(!0).map((function(e) {

        var t = e.getNamePath(),
        r = e.getMeta(),
        a = (0, i.default)((0, i.default)({
        }, r), {
    }, {

    name: t,
    value: n.getFieldValue(t)
});
return Object.defineProperty(a, "originRCField", {

    value: !0
}), a
}))
},
this.initEntityValue = function(e) {

    var t = e.props.initialValue;
    if (void 0  ! ==   t) {

        var r = e.getNamePath();
        void 0   == =  (0, y.getValue)(n.store, r)  &&  (n.store = (0, y.setValue)(n.store, r, t))
    }
},
this.registerField = function(e) {

    if (n.fieldEntities.push(e), void 0  ! ==   e.props.initialValue) {

        var t = n.store;
        n.resetWithFieldInitialValue({

            entities: [e],
            skipExist: !0
        }),
    n.notifyObservers(t, [e.getNamePath()], {

        type: "valueUpdate",
        source: "internal"
    })
}
return function(t, r) {

    if (n.fieldEntities = n.fieldEntities.filter((function(t) {

        return t  ! ==   e
    })), !1   == =  (void 0  ! ==   r ? r : n.preserve)  &&  !t) {

    var a = e.getNamePath();
    a.length  &&  void 0  ! ==   n.getFieldValue(a)  &&  (n.store = (0, y.setValue)(n.store, a, void 0))
}
}
},
this.dispatch = function(e) {

    switch (e.type) {

        case "updateValue":
        var t = e.namePath,
        r = e.value;
        n.updateValue(t, r);
        break;
        case "validateField":
        var a = e.namePath,
        o = e.triggerName;
        n.validateFields([a], {

            triggerName: o
        })
}
},
this.notifyObservers = function(e, t, r) {

    if (n.subscribable) {

        var a = (0, i.default)((0, i.default)({
        }, r), {
    }, {

    store: n.getFieldsValue(!0)
});
n.getFieldEntities().forEach((function(n) {

    (0, n.onStoreChange)(e, t, a)
}))
} else n.forceRootUpdate()
},
this.updateValue = function(e, t) {

    var r = (0, y.getNamePath)(e),
    a = n.store;
    n.store = (0, y.setValue)(n.store, r, t),
    n.notifyObservers(a, [r], {

        type: "valueUpdate",
        source: "internal"
    });
var o = n.getDependencyChildrenFields(r);
o.length  &&  n.validateFields(o),
n.notifyObservers(a, o, {

    type: "dependenciesUpdate",
    relatedFields: [r].concat((0, u.default)(o))
});
var i = n.callbacks.onValuesChange;
i  &&  i((0, y.cloneByNamePathList)(n.store, [r]), n.getFieldsValue());
n.triggerOnFieldsChange([r].concat((0, u.default)(o)))
},
this.setFieldsValue = function(e) {

    n.warningUnhooked();
    var t = n.store;
    e  &&  (n.store = (0, y.setValues)(n.store, e)),
    n.notifyObservers(t, null, {

        type: "valueUpdate",
        source: "external"
    })
},
this.getDependencyChildrenFields = function(e) {

    var t = new Set,
    r = [],
    a = new v.default;
    n.getFieldEntities().forEach((function(e) {

        (e.props.dependencies  ||  []).forEach((function(t) {

            var n = (0, y.getNamePath)(t);
            a.update(n, (function() {

                var t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : new Set;
                return t.add(e), t
            }))
    }))
}));
return function e(n) {

    (a.get(n)  ||  new Set).forEach((function(n) {

        if (!t.has(n)) {

            t.add(n);
            var a = n.getNamePath();
            n.isFieldDirty()  &&  a.length  &&  (r.push(a), e(a))
        }
}))
}(e),
r
},
this.triggerOnFieldsChange = function(e, t) {

    var r = n.callbacks.onFieldsChange;
    if (r) {

        var a = n.getFields();
        if (t) {

            var o = new v.default;
            t.forEach((function(e) {

                var t = e.name,
                n = e.errors;
                o.set(t, n)
            })),
        a.forEach((function(e) {

            e.errors = o.get(e.name)  ||  e.errors
        }))
}
r(a.filter((function(t) {

    var n = t.name;
    return (0, y.containsNamePath)(e, n)
})), a)
}
},
this.validateFields = function(e, t) {

    n.warningUnhooked();
    var r = !!e,
    a = r ? e.map(y.getNamePath) : [],
    o = [];
    n.getFieldEntities(!0).forEach((function(l) {

        if (r  ||  a.push(l.getNamePath()), (null  ==  t ? void 0 : t.recursive)  &&  r) {

            var u = l.getNamePath();
            u.every((function(t, n) {

                return e[n]   == =  t  ||  void 0   == =  e[n]
            }))  &&  a.push(u)
    }
if (l.props.rules  &&  l.props.rules.length) {

    var c = l.getNamePath();
    if (!r  ||  (0, y.containsNamePath)(a, c)) {

        var s = l.validateRules((0, i.default)({

            validateMessages: (0, i.default)((0, i.default)({
            }, h.defaultValidateMessages), n.validateMessages)
    }, t));
o.push(s.then((function() {

    return {

        name: c,
        errors: []
    }
})).catch((function(e) {

return Promise.reject({

    name: c,
    errors: e
})
})))
}
}
}));
var l = (0, p.allPromiseFinish)(o);
n.lastValidatePromise = l,
l.catch((function(e) {

    return e
})).then((function(e) {

var t = e.map((function(e) {

    return e.name
}));
n.notifyObservers(n.store, t, {

    type: "validateFinish"
}), n.triggerOnFieldsChange(t, e)
}));
var u = l.then((function() {

    return n.lastValidatePromise   == =  l ? Promise.resolve(n.getFieldsValue(a)) : Promise.reject([])
})).catch((function(e) {

var t = e.filter((function(e) {

    return e  &&  e.errors.length
}));
return Promise.reject({

    values: n.getFieldsValue(a),
    errorFields: t,
    outOfDate: n.lastValidatePromise  ! ==   l
})
}));
return u.catch((function(e) {

    return e
})),
u
},
this.submit = function() {

    n.warningUnhooked(),
    n.validateFields().then((function(e) {

        var t = n.callbacks.onFinish;
        if (t) try {

            t(e)
        } catch (e) {

        console.error(e)
    }
})).catch((function(e) {

var t = n.callbacks.onFinishFailed;
t  &&  t(e)
}))
},
this.forceRootUpdate = t
};
t.default = function(e) {

    var t = s.useRef(),
    n = s.useState({
    }),
r = (0, o.default)(n, 2)[1];
if (!t.current)
if (e) t.current = e;
else {

    var a = new m((function() {

        r({
        })
}));
t.current = a.getForm()
}
return [t.current]
}
}
