/**
 * Module: HOOK_MARK
 * Original ID: 156839
 * Exports: HOOK_MARK
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.HOOK_MARK = void 0;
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
i = r(n(948284));
t.HOOK_MARK = "RC_FORM_INTERNAL_HOOKS";
var l = function() {

    (0, i.default)(!1, "Can not find FormContext. Please make sure you wrap Field under Form.")
},
u = o.createContext({

    getFieldValue: l,
    getFieldsValue: l,
    getFieldError: l,
    getFieldsError: l,
    isFieldsTouched: l,
    isFieldTouched: l,
    isFieldValidating: l,
    isFieldsValidating: l,
    resetFields: l,
    setFields: l,
    setFieldsValue: l,
    validateFields: l,
    submit: l,
    getInternalHooks: function() {

        return l(), {

            dispatch: l,
            initEntityValue: l,
            registerField: l,
            useSubscribe: l,
            setInitialValues: l,
            setCallbacks: l,
            getFields: l,
            setValidateMessages: l,
            setPreserve: l
        }
}
});
t.default = u
}
