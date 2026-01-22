/**
 * Module: JSONStringify
 * Original ID: 97842
 * Exports: JSONStringify, JSONParse, StateEntityField, KeyEntityMapField, EntityMapField, EntityField
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.JSONStringify = t.JSONParse = t.isSameMap = t.isSameArray = t.getValueByPaths = t.isObject = t.nullFunction = t.isArray = t.isValidNumber = t.isNumber = t.isBoolean = t.isDef = t.isString = t.isNull = t.typeOf = t.setIfUndefined = t.getKeys = t.createSet = t.isEmpty = t.makeDisposable = t.makeRefCounted = t.traverseObject = t.unbindMaterialData = t.bindMaterialData = t.StateEntityField = t.KeyEntityMapField = t.EntityMapField = t.EntityField = t.updateField = t.bindFieldsByState = t.defineStateField = t.defineKeyEntityMapField = t.defineEntityMapField = t.defineEntityField = t.defineReadonlyField = t.defineFields = t.defineField = void 0;
const i = o(41861),
n = o(47195),
r = o(24567),
a = o(18439),
s = o(55173),
l = o(40193),
c = o(81884),
d = o(59145);
Object.defineProperty(t, "isNumber", {

    enumerable: !0,
    get: function () {

        return d.isNumber
    }
}),
Object.defineProperty(t, "isValidNumber", {

    enumerable: !0,
    get: function () {

        return d.isValidNumber
    }
});
const h = o(55995);

function u(e, t, o = {
}) {

let n = o.get,
r = o.set;
if (n  ||  r) i.Logger.console.assert(r  &&  n, `field ${
    t
}: getter & setter should be provided in pairs.`);
else {

    const i = o.validate,
    a = o.equals,
    s = o.binaryEqual  ||  function (e, t) {

        return e   == =  t
    };
let l = o.initialValue;
const c = o.willChange  ||  M,
d = o.changed  ||  M;
n = function () {

    return l
},
r = function (o) {

    if (a) {

        if (a.call(this, o)) return
    } else if (s(l, o)) return;
if (i  &&  !i.call(e, o)) return;
const n = l;
c.call(e, n, o, t, e),
l = o,
d.call(e, n, o, t, e)
}
}
Object.defineProperty(e, t, {

    enumerable: !0,
    configurable: !0,
    get: n,
    set: r
})
}

function g(e, t, o, i = {
}) {

const a = i.prefix  ||  "__",
c = i.get,
h = i.set,
g = i.partialSet,
m = i.preprocess,
y = i.validate,
_ = i.equals,
C = i.binaryEqual  ||  function (e, t) {

    return "number"  ==  typeof e  &&  "number"  ==  typeof t ? (0, d.nearlyEquals)(e, t) : Array.isArray(e)  &&  Array.isArray(t) ? v(e, t) : e   == =  t
},
S = !i.noTransaction,
P = !i.noEvent,
E = i.preSet,
M = i.postSet  ||  function (e, o) {

    e  &&  e instanceof n.MaterialData  &&  f(this, e),
    o  &&  o instanceof n.MaterialData  &&  p(this, t, o, {

        noTransaction: i.noTransaction,
        noEvent: i.noEvent,
        fieldValueType: i.fieldValueType,
        preSet: i.preSetMaterial,
        postSet: i.postSetMaterial
    })
},
b = a + t;
c  &&  (h  ||  g)  ||  e.hasOwnProperty(b)  ||  (e[b] = o);
const T = c  ||  function () {

    return e[b]
};
u(e, t, {

    get: T,
    set: h  ||  function (o) {

        if (m  &&  (o = m.call(this, o)), y  &&  !y.call(e, o)) return;
        if (_  &&  _.call(this, o)) return;
        const n = T.call(e);
        if (_  ||  !C(n, o)) {

            if (n  &&  n instanceof r.Entity  &&  n.isRoot()  &&  n.recycle(), S  &&  "function"  ==  typeof e.transact) {

                const o = {

                    fieldValueType: i.fieldValueType  ||  l.FieldValueType.Generic,
                    ignoreWarning: i.ignoreWarning
                };
            e.transact(t, s.EntityTransactionType.Modification, o)
        }
    E  &&  E.call(e), g ? g.call(e, o) : e[b] = o, M  &&  M.call(e, n, o), P  &&  e.raiseFieldChanged(t, n, o), e.dirty()
}
}
})
}

function p(e, t, o, i = {
}) {

if (!e  ||  !o) return;
const n = !i.noTransaction,
r = !i.noEvent,
a = i.preSetMaterial,
c = i.postSetMaterial;
o.bindOwnerObject(e, (function (o) {

    if (n  &&  "function"  ==  typeof e.transact) {

        const o = {

            fieldValueType: l.FieldValueType.MaterialDataField
        };
    e.transact(t, s.EntityTransactionType.Modification, o)
}
a  &&  a.call(e)
}), (function (o) {

const i = o  &&  o.data;
c  &&  c.call(e, i, i), r  &&  e.raiseFieldChanged(t, i, i)
}))
}

function f(e, t) {

    e  &&  t  &&  t.unbindOwnerObject(e)
}

function m(e = {
}) {

return (t, o) => {

    const i = o,
    a = e.prefix  ||  "__",
    c = e.get,
    h = e.set,
    u = e.partialSet,
    g = e.preprocess,
    m = e.validate,
    y = e.equals,
    _ = e.binaryEqual  ||  function (e, t) {

        return "number"  ==  typeof e  &&  "number"  ==  typeof t ? (0, d.nearlyEquals)(e, t, 1e-9) : Array.isArray(e)  &&  Array.isArray(t) ? v(e, t) : e   == =  t
    },
C = !e.noTransaction,
S = !e.noEvent,
P = e.preSet,
E = e.postSet  ||  function (t, o) {

    t  ! ==   o  &&  (t  &&  t instanceof n.MaterialData  &&  f(this, t), o  &&  o instanceof n.MaterialData  &&  p(this, i, o, {

        noTransaction: e.noTransaction,
        noEvent: e.noEvent,
        preSet: e.preSetMaterial,
        postSet: e.postSetMaterial
    }))
},
M = a + i,
b = c  ||  function () {

    let t = this[M];
    return void 0   == =  t  &&  void 0  ! ==   e.defaultValue  &&  (this[M] = t = e.defaultValue),
    t
},
T = h  ||  function (t) {

    if (g  &&  (t = g.call(this, t)), m  &&  !m.call(this, t)) return;
    if (y  &&  y.call(this, t)) return;
    const o = b.call(this);
    if (y  ||  !_  ||  !_(o, t)) {

        if (o  &&  o instanceof r.Entity  &&  o.isRoot()  &&  o.recycle(), C  &&  "function"  ==  typeof this.transact) {

            const t = {

                fieldValueType: e.fieldValueType  ||  l.FieldValueType.Generic,
                ignoreWarning: e.ignoreWarning
            };
        this.transact(i, s.EntityTransactionType.Modification, t)
    }
P  &&  P.call(this),
u ? u.call(this, t) : this[M] = t,
E  &&  E.call(this, o, t),
S  &&  this.raiseFieldChanged(i, o, t)
}
};
return {

    get() {

        return b.call(this)
    },
set(e) {

    T.call(this, e)
}
}
}
}

function y(e, t, o) {

    let n = o;
    "function"  !=  typeof o  &&  (n = function () {

        return o
    }),
Object.defineProperty(e, t, {

    enumerable: !1,
    configurable: !0,
    get: n,
    set() {

        i.Logger.console.error("trying to assign value to a readonly field: " + t)
    }
})
}
t.defineField = u,
t.defineEntityField = g,
t.defineEntityMapField = function (e, t, o = {
}, i = {
}) {

i.binaryEqual = i.binaryEqual  ||  b,
i.fieldValueType = l.FieldValueType.EntityMap,
g(e, t, o, i)
},
t.defineKeyEntityMapField = function (e, t, o = {
}, i = {
}) {

i.binaryEqual = i.binaryEqual  ||  b,
i.fieldValueType = l.FieldValueType.KeyEntityMap,
g(e, t, o, i)
},
t.bindMaterialData = p,
t.unbindMaterialData = f,
t.EntityField = m,
t.EntityMapField = function (e = {
}) {

return e.binaryEqual = e.binaryEqual  ||  b,
e.fieldValueType = l.FieldValueType.EntityMap,
e.defaultValue = e.defaultValue  ||  {
},
m(e)
},
t.KeyEntityMapField = function (e = {
}) {

return e.binaryEqual = e.binaryEqual  ||  b,
e.fieldValueType = l.FieldValueType.KeyEntityMap,
e.defaultValue = e.defaultValue  ||  {
},
m(e)
},
t.defineReadonlyField = y,
t.defineFields = function (e, t = {
}) {

Object.entries(t).forEach((function (t) {

    const o = t[0],
    i = t[1];
    let n = i.readonly  ||  !1;
    i.get  &&  !i.set  &&  (n = !0), n ? y(e, o, i.get  ||  i.initialValue) : u(e, o, i)
}))
},
t.bindFieldsByState = function (e, t, o) {

    const i = t  ||  {
    };
Object.keys(i).forEach((function (e) {

    const i = t[e];
    if ("string"  ==  typeof i) {

        const t = o[i];
        t  &&  e in this  &&  (this[e] = t)
    } else n = i, Array.isArray(n)  &&  n.reduce(((e, t) => Array.isArray(t)  &&  t.reduce(((e, t) => e  &&  "string"  ==  typeof t), !0)), !0)  &&  (this[e] = i.map((t => t.map((t => {

    const i = o[t];
    if (i) return i.bindObjectFieldChanged(this, e), i
})))));
var n
}), e)
},
t.defineStateField = function (e, t, o, n, r = !0, s = {
}) {

const l = (s.prefix  ||  "__") + t,
c = s.setState  ||  function (o) {

    e[l] = o,
    o.bindObjectFieldChanged(e, t)
};
if (!(e[l] instanceof a.State)) {

    const t = n ? new n : new a.State;
    t.__persistable = !1  ! ==   r,
    t.__value = o,
    c.call(e, t)
}
const d = s.get,
h = s.set,
g = s.validate;
u(e, t, {

    get: d  ||  function () {

        const o = e[l];
        if (o) return o.value;
        i.Logger.console.assert(!1, `undefined state ${
            t
        }`)
},
set: h  ||  function (o) {

    if (g  &&  !g.call(e, o)) return;
    let n = e[l];
    if (!n) return void i.Logger.console.assert(!1, `undefined state ${
        t
    }`);
const r = o instanceof a.State;
if (r  &&  o   == =  n) return;
if (!r  &&  o   == =  n.value) return;
const s = n.__value,
d = r ? o.value : o;
r ? (n  &&  n.unbindOwnerObject(e), n = o, c.call(e, n)) : n.value = d, r  &&  e.raiseFieldChanged(t, s, d)
}
})
},
t.StateEntityField = function (e, t = {
}) {

return (o, n) => {

    const r = n,
    c = t.prefix  ||  "__",
    h = t.get,
    u = t.set,
    g = t.partialSet,
    p = t.validate,
    f = t.preprocess,
    m = !t.noTransaction,
    y = !t.noEvent,
    _ = t.preSet,
    C = t.postSet,
    S = t.partialSetState,
    P = c + r,
    E = t.setState  ||  function (e) {

        S ? S.call(this, e) : this[P] = e;
        const t = this;
        e  &&  e.bindOwnerObject(this, (function (e) {

            if (m  &&  "function"  ==  typeof t.transact) {

                const e = {

                    fieldValueType: l.FieldValueType.StateField
                };
            t.transact(r, s.EntityTransactionType.Modification, e)
        }
    _  &&  _.call(t)
}), (function (o) {

const i = o  &&  o.data  ||  {

    object: e
};
C  &&  C.call(t, i.oldValue, i.newValue), y  &&  t.raiseFieldChanged(r, i.oldValue, i.newValue)
}))
},
M = t.getState  ||  function (o = !0) {

    let i = this[P];
    if (o  &&  !(i instanceof a.State)) {

        const o = e ? new e : new a.State;
        o.__persistable = !1  ! ==   t.persistable,
        o.__value = t.defaultValue,
        i = o,
        E.call(this, i)
    }
return i
},
v = h  ||  function () {

    const e = M.call(this, !0);
    return e  &&  e.value
},
b = h  ||  function () {

    const e = M.call(this, !1);
    return e  &&  e.value
},
T = t.equals  ||  function (e) {

    const t = M.call(this, !1);
    if (e instanceof a.State) return e   == =  t;
    if (t) {

        const t = b.call(this);
        return "number"  ==  typeof e  &&  "number"  ==  typeof t ? (0, d.nearlyEquals)(e, t) : e   == =  t
    }
return !1
},
x = t.binaryEqual,
I = u  ||  function (e) {

    f  &&  (e = f.call(this, e));
    const o = e instanceof a.State,
    n = !o;
    let c = M.call(this, n);
    if (!c  &&  n) return void (t.getState  ||  i.Logger.console.assert(!1, `undefined state ${
        r
    }`));
if (p  &&  !p.call(this, e)) return;
if (T  &&  T.call(this, e)) return;
const d = b.call(this);
if (!T  &&  x  &&  x(d, e)) return;
if (m  &&  "function"  ==  typeof this.transact) {

    const e = {

        fieldValueType: t.fieldValueType  ||  l.FieldValueType.State
    };
this.transact(r, s.EntityTransactionType.Modification, e)
}
_  &&  _.call(this);
const h = o ? e.value : e;
g ? g.call(this, e) : o ? (c  &&  c.unbindOwnerObject(this), c = e, E.call(this, c)) : c.value = h,
(o  ||  "number"  ==  typeof e)  &&  (C  &&  C.call(this, d, h), y  &&  this.raiseFieldChanged(r, d, h))
};
return {

    get() {

        return v.call(this)
    },
set(e) {

    I.call(this, e)
}
}
}
},
t.updateField = function (e, t, o) {

    const i = "__" + t,
    n = e[i];
    n instanceof a.State ? n.value = o : e[i] = o
},
t.traverseObject = function e(t, o = null, i = !1, n = null, r = null, a = null) {

    const s = a  ||  t,
    l = typeof t;
    switch (o  &&  (i  &&  t   == =  s  ||  o(t, l, n, r, s)), l) {

        case "number":
        case "string":
        case "boolean":
        case "function":
        break;
        case "object":
        if (t instanceof Array) t.forEach(((t, n, r) => {

            e(t, o, i, n, r, s)
        }));
    else if (t instanceof Map) t.forEach(((t, n, r) => {

        e(t, o, i, n, r, s)
    }));
else
for (const n in t) t.hasOwnProperty(n)  &&  e(t[n], o, i, n, t, s);
break;
default:
for (const n in t) t.hasOwnProperty(n)  &&  e(t[n], o, i, n, t, s)
}
};
const _ = function () {

    const e = {

        xRefCount: 0,
        xAddRef() {

            return this.xRefCount++,
            this
        },
    xRelease() {

        return this.xRefCount  <=  0 ? (i.Logger.console.warn("calling xRelease() on a object which should be already disposed"), this) : (this.xRefCount--, 0   == =  this.xRefCount  &&  this.dispose  &&  this.dispose(), this)
    }
};
return function (t) {

    return Object.assign(t, e),
    t
}
}();
t.makeRefCounted = _;
const C = function () {

    const e = {

        xIsDisposed: !1,
        signalDisposed: null,
        dispose() {

            return assert(!this.xIsDisposed, "calling dispose() on an object that was already disposed", "HSCore.Util"),
            this.xIsDisposed = !0,
            this.signalDisposed.dispatch(),
            this
        },
    xReset() {

        return this.xIsDisposed = !1,
        this
    },
xAppendDbgInfo: () => {

}
};
let t = function (t) {

    return Object.assign(t, e),
    t.signalDisposed = new h.Signal(t),
    t
};
if (DEBUG) {

    e.xDebugInfo = "",
    e.xAppendDbgInfo = function (e) {

        this.xDebugInfo = e + this.xDebugInfo
    };
const o = e.xReset;
e.xReset = function () {

    this.xDebugInfo = (new Error).stack,
    o.call(this)
};
const i = t;
t = function (e) {

    const t = i(e);
    return t.xDebugInfo = (new Error).stack,
    t
}
}
return t
}();

function S(e) {

    const t = typeof e;
    if ("object"  ==  t) {

        if (!e) return "null";
        {

            if (e instanceof Array) return "array";
            if (e instanceof Object) return t;
            const o = Object.prototype.toString.call(e);
            if ("[object Window]"  ==  o) return "object";
            if ("[object Array]"  ==  o  ||  "number"  ==  typeof e.length  &&  void 0  ! ==   e.splice  &&  void 0  ! ==   e.propertyIsEnumerable  &&  !e.propertyIsEnumerable("splice")) return "array";
            if ("[object Function]"  ==  o  ||  void 0  ! ==   e.call  &&  void 0  ! ==   e.propertyIsEnumerable  &&  !e.propertyIsEnumerable("call")) return "function"
        }
} else if ("function"  ==  t  &&  void 0   == =  e.call) return "object";
return t
}

function P(e) {

    return "array"  ==  S(e)
}

function E(e) {

    return e   == =  Object(e)
}

function M() {

}

function v(e, t, o = !0, i = ((e, t) => e   == =  t)) {

    if (e.length  ! ==   t.length) return !1;
    if (o) {

        for (let o = 0; o < e.length; o++)
        if (!i(e[o], t[o])) return !1;
        return !0
    }
return e.every((e => ((e, t) => {

    for (let o = 0; o < e.length; o++)
    if (i(t, e[o])) return !0;
    return !1
})(t, e)))
}

function b(e, t) {

    return v(Object.values(e  ||  {
    }), Object.values(t  ||  {
}))
}
t.makeDisposable = C,
t.createSet = function e() {

    const t = arguments.length;
    if (1  ==  t  &&  P(arguments[0])) return e.apply(null, arguments[0]);
    const o = {
    };
for (let e = 0; e < t; e++) o[arguments[e]] = !0;
return o
},
t.getKeys = function (e) {

    const t = [];
    let o = 0;
    for (const i in e) t[o++] = i;
    return t
},
t.setIfUndefined = function (e, t, o) {

    return t in e ? e[t] : e[t] = o
},
t.isEmpty = function (e) {

    for (const t in e) return !1;
    return !0
},
t.typeOf = S,
t.isNull = function (e) {

    return null   == =  e
},
t.isArray = P,
t.isString = function (e) {

    return "string"  ==  typeof e
},
t.isDef = function (e) {

    return void 0  ! ==   e
},
t.isBoolean = function (e) {

    return "boolean"  ==  typeof e
},
t.isObject = E,
t.nullFunction = M,
t.getValueByPaths = function (e, t, o) {

    let i = t;
    for (const t of e) {

        if (!E(i)  ||  !(t in i)) return o;
        i = i[t]
    }
return i
},
t.isSameArray = v,
t.isSameMap = function (e, t, o = ((e, t) => e   == =  t)) {

    if (!e  !=  !t) return !1;
    if (!e) return !0;
    if (e instanceof Map  &&  t instanceof Map) {

        if (e.size  ! ==   t.size) return !1;
        for (const [i, n] of e) {

            if (!t.has(i)) return !1;
            if (!o(t.get(i), n)) return !1
        }
    for (const [i, n] of t) {

        if (!e.has(i)) return !1;
        if (!o(e.get(i), n)) return !1
    }
return !0
}
for (const i in e) {

    if (!(i in t)) return !1;
    if (!o(e[i], t[i])) return !1
}
for (const i in t) {

    if (!(i in e)) return !1;
    if (!o(e[i], t[i])) return !1
}
return !0
},
t.JSONParse = function (e) {

    if ("string"  !=  typeof e) return e;
    const t = JSON.parse(e);
    return t  &&  !0   == =  t.circularReference  &&  ((0, c.JSONRetrocycle)(t), delete t.circularReference),
    t
},
t.JSONStringify = function (e) {

    if ("string"  ==  typeof e) return e;
    let t;
    try {

        t = JSON.stringify(e)
    } catch (o) {

    e.circularReference = !0,
    t = JSON.stringify((0, c.JSONDecycle)(e))
}
return t
}
}
