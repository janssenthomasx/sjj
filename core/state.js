/**
 * Module: State
 * Original ID: 18439
 * Exports: StateField, State
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StateField = t.State = void 0;
const i = o(41861),
n = o(55995);
class r {

    constructor(e = "", t) {

        this.localId = "",
        this.name = "Default",
        this.isEditable = !0,
        this.__value = void 0,
        this.__persistable = !0,
        this._disposed = !1,
        this.id = HSCore.Util.IDGenerator.generate(e, HSCore.Util.IDGeneratorType.State),
        this._doc = t  ||  HSCore.Doc.getDocManager().activeDocument,
        this._signalValueChanging = new n.Signal(this),
        this._signalValueChanged = new n.Signal(this),
        this._signalHook = new n.SignalHook,
        this._doc.stateManager.add(this)
    }
get value() {

    return this.__value
}
set value(e) {

    const t = this.__value;
    t  ! ==   e  &&  (this.dispatchValueChanging(t, e), this.__value = e, this.dispatchValueChanged(t, e))
}
get ID() {

    return this.id
}
getClassName() {

    const e = this.constructor.Class  ||  this.constructor.prototype.Class;
    return e ? e.slice(e.lastIndexOf(".") + 1) : this.constructor.name
}
get tag() {

    return this._tag  ||  (this._tag = `${
        this.getClassName()
    }-${
    this.id
}`),
this._tag
}
init(e, t) {

    this.localId = e.localId,
    this.__value = e.value,
    this.name = e._des,
    this.isEditable = !!e.isEditable
}
validateNumberInput(e, t) {

    return !!(t instanceof r  ||  HSCore.Util.Object.isValidNumber(t))  ||  (assert(!1, `${
        this.tag
    }: invalid ${
    e
}.`, "HSCore.State"), !1)
}
verify() {

    return this.id  &&  this.__persistable  &&  void 0  ! ==   this.__value  &&  null  ! ==   this.__value
}
verifyBeforeDump() {

    return this.verify()
}
dump(e = void 0, t = {
}) {

this.verifyBeforeDump()  ||  log.error(`${
    this.tag
} verify failed!`, "HSCore.Dump.Error");
const o = {

    l: HSConstants.ClassLNameToSName.get(this.constructor.Class),
    id: this.id
};
return t.statesData  &&  (t.statesData[this.id] = o),
this.localId  &&  (o.localId = this.localId),
this.name  &&  "Default"  ! ==   this.name  &&  (o.name = this.name),
null  !=  this.__value  &&  (o.value = this.__value),
this.isEditable  &&  (o.isEditable = this.isEditable),
[o]
}
load(e, t = {
}) {

e  &&  (e.localId  &&  (this.localId = e.localId), e.name  &&  (this.name = e.name), this.__value = e.value, this.isEditable = !!e.isEditable)
}
bindObjectFieldChanged(e, t) {

    this._signalHook.listen(this._signalValueChanged, (o => {

        const i = o.data.oldValue,
        n = o.data.newValue  ||  o.data.value;
        e.raiseFieldChanged(t, i, n)
    }), e)
}
raiseFieldChanged(e, t, o) {

    this.onFieldChanged(e, t, o),
    this.dispatchValueChanged(t, o, e)
}
onFieldChanged(e, t, o) {

}
dispatchValueChanging(e, t, o) {

    this._signalValueChanging.dispatch({

        object: this,
        fieldName: o,
        oldValue: e,
        newValue: t
    })
}
dispatchValueChanged(e, t, o) {

    this._signalValueChanged.dispatch({

        object: this,
        fieldName: o,
        oldValue: e,
        newValue: t,
        name: o,
        value: t
    })
}
_bindChildState(e, t) {

    e  &&  e.bindOwnerObject(this, (o => {

        const i = o  &&  o.data  ||  {

            object: e
        };
    this.dispatchValueChanging(i, i, t)
}), (o => {

const i = o  &&  o.data  ||  {

    object: e
};
this.dispatchValueChanged(i, i, t)
}))
}
_unbindChildState(e) {

    e  &&  e.unbindOwnerObject(this)
}
bindOwnerObject(e, t, o) {

    this._signalHook.listen(this._signalValueChanging, t.bind(e)),
    this._signalHook.listen(this._signalValueChanged, o.bind(e))
}
unbindOwnerObject(e) {

    this._signalHook.unlistenGroup(e)
}
unbindObject(e) {

    this.unbindOwnerObject(e)
}
unbindAll() {

    this._signalHook.unlistenAll()
}
destroy() {

    const e = this;
    e._signalHook.dispose(),
    e._signalHook = void 0,
    e._signalValueChanging.dispose(),
    e._signalValueChanging = void 0,
    e._signalValueChanged.dispose(),
    e._signalValueChanged = void 0,
    this._disposed = !0
}
static registerClass(e, t) {

    t.prototype.Class = e,
    r._constructorByClassName.set(e, t)
}
static getClass(e) {

    let t = HSConstants.ClassSNameToLName.get(e);
    return t  ||  (t = e),
    r._constructorByClassName.get(t)
}
static createFromDump(e, t = {
}) {

if (!e) return;
let o,
i = e.id;
if (t.stateIdGenerator  &&  (i = t.stateIdGenerator.generate(i)), i  &&  t.states  &&  (o = t.states[i], o)) return o;
let n = r.getClass(e.l  ||  e.Class);
return n  ||  (n = r),
o = new n(i),
t.states  &&  (t.states[o.id] = o),
o.load(e, t),
o
}
static dumpState(e, t = {
}) {

const o = t.statesData  &&  t.statesData[e.id];
return o ? [o] : e.dump(t.callback, t)
}
static loadFromDump(e, t = {
}, o = !1) {

if (!e) return;
const i = r.getExistingState(e.id, t);
return i ? (o  &&  i.load(e, t), i) : r.createFromDump(e, t)
}
static loadFromDumpById(e, t = {
}, o = !1) {

if (!e) return;
const i = r.getExistingState(e, t),
n = t.statesData  &&  t.statesData[e];
return i ? (o  &&  n  &&  i.load(n, t), i) : n ? r.createFromDump(n, t) : void 0
}
static getExistingState(e, t = {
}) {

if (!e) return;
let o = e;
return o  &&  t.stateIdGenerator  &&  t.stateIdGenerator.getNewId  &&  (o = t.stateIdGenerator.getNewId(e)),
o ? t.getStateById ? t.getStateById(o) : t.states  &&  t.states[o] : void 0
}
setValueSilent(e) {

    this.__value = e
}
}
t.State = r,
r.Class = HSConstants.ModelClass.State,
r._constructorByClassName = new Map,
t.StateField = function (e, t = {
}) {

return (o, n) => {

    const a = n,
    s = t.prefix  ||  "__",
    l = t.get,
    c = t.set,
    d = t.partialSet,
    h = t.validate,
    u = t.partialSetState,
    g = s + a,
    p = t.setState  ||  function (e) {

        u ? u.call(this, e) : this[g] = e,
        e  &&  this._bindChildState(e, a)
    },
f = t.getState  ||  function (o = !0) {

    let i = this[g];
    if (o  &&  !(i instanceof r)) {

        const o = e ? new e : new r;
        o.__persistable = !1  ! ==   t.persistable,
        o.__value = t.defaultValue,
        i = o,
        p.call(this, i)
    }
return i
},
m = l  ||  function () {

    const e = f.call(this, !0);
    return e  &&  e.value
},
y = l  ||  function () {

    const e = f.call(this, !1);
    return e  &&  e.value
},
_ = t.equals  ||  function (e) {

    const t = f.call(this, !0);
    if (e instanceof r  &&  e   == =  t) return !0;
    if (t) {

        const t = y.call(this);
        return "number"  ==  typeof e  &&  "number"  ==  typeof t ? HSCore.Util.Math.nearlyEquals(e, t) : e   == =  t
    }
return !1
},
C = t.binaryEqual,
S = c  ||  function (e) {

    const o = e instanceof r,
    n = !o;
    let s = f.call(this, n);
    if (!s  &&  n) return void (t.getState  ||  i.Logger.console.assert(!1, `undefined state ${
        a
    }`));
if (h  &&  !h.call(this, e)) return;
if (_  &&  _.call(this, e)) return;
const l = y.call(this);
if (!_  &&  C  &&  C(l, e)) return;
let c;
const u = e instanceof r ? e.value : e;
d ? d.call(this, e) : o ? (c = s, "function"  ==  typeof this.dispatchValueChanging  &&  this.dispatchValueChanging(l, u, a), this._unbindChildState(c), p.call(this, e), s = e) : s.value = u,
o  &&  "function"  ==  typeof this.dispatchValueChanged  &&  this.dispatchValueChanged(l, u, a)
};
return {

    get() {

        return m.call(this)
    },
set(e) {

    S.call(this, e)
}
}
}
},
r.registerClass(r.Class, r)
}
