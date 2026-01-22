/**
 * Module: Signal
 * Original ID: 55995
 * Exports: SignalHook, SignalEvent, Signal
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SignalHook = t.SignalEvent = t.Signal = void 0;
const i = o(41861);
let n = 0,
r = 0;
new class {

    constructor() {

        this._signalSet = new Set,
        this._signalHookSet = new Set,
        this._currentAddSignalSet = new Set,
        this._currentAddSignalHookSet = new Set,
        this._currentDisposedSignalSet = new Set,
        this._currentDisposedSignalHookSet = new Set
    }
_needTrack(e) {

    return !1
}
trackSignal(e) {

    this._needTrack(e)  &&  (e._id = n, n  +=  1, this._currentAddSignalSet.add(e))
}
unTrackSignal(e) {

    this._needTrack(e)  &&  (this._signalSet.delete(e), this._currentAddSignalSet.delete(e), this._currentDisposedSignalSet.add(e))
}
trackSignalHook(e) {

    this._needTrack(e)  &&  (e._id = r, r  +=  1, this._currentAddSignalHookSet.add(e))
}
unTrackSignalHook(e) {

    this._needTrack(e)  &&  (this._signalHookSet.delete(e), this._currentAddSignalHookSet.delete(e), this._currentDisposedSignalHookSet.add(e))
}
clear() {

    this._signalSet.clear(),
    this._signalHookSet.clear(),
    this._currentAddSignalSet.clear(),
    this._currentAddSignalHookSet.clear(),
    this._currentDisposedSignalSet.clear(),
    this._currentDisposedSignalHookSet.clear()
}
flush() {

    for (const e of this._currentAddSignalSet) this._signalSet.add(e);
    this._currentAddSignalSet.clear();
    for (const e of this._currentAddSignalHookSet) this._signalHookSet.add(e);
    this._currentAddSignalHookSet.clear(),
    this._currentDisposedSignalSet.clear(),
    this._currentDisposedSignalHookSet.clear()
}
dumpLastSignal() {

    this._signalSet.forEach((e => {

        i.Logger.console.log(e)
    }))
}
dumpLastHook() {

    this._signalHookSet.forEach((e => {

        i.Logger.console.log(e)
    }))
}
dumpCurrentSignal() {

    this._currentAddSignalSet.forEach((e => {

        i.Logger.console.log(e)
    }))
}
dumpCurrentDisposedSignal() {

    this._currentDisposedSignalSet.forEach((e => {

        i.Logger.console.log(e)
    }))
}
dumpCurrentDisposedHook() {

    this._currentDisposedSignalHookSet.forEach((e => {

        i.Logger.console.log(e)
    }))
}
dumpCurrentHook() {

    this._currentAddSignalHookSet.forEach((e => {

        i.Logger.console.log(e)
    }))
}
dumpAllSignal() {

    this._signalSet.forEach((e => {

        i.Logger.console.log(e)
    })),
this._currentAddSignalSet.forEach((e => {

    i.Logger.console.log(e)
}))
}
dumpAllHook() {

    this._signalHookSet.forEach((e => {

        i.Logger.console.log(e)
    })),
this._currentAddSignalHookSet.forEach((e => {

    i.Logger.console.log(e)
}))
}
};
class a {

    constructor(e) {

        this._eventsCallback = [],
        this._eventsCallback = [],
        this.defaultTarget = e,
        this._disposed = !1
    }
static addGlobalDispatchCondition(e) {

    a.s_conditions.push(e)
}
static removeGlobalDispatchCondition(e) {

    a.s_conditions.xRemove(e)
}
static clearGlobalDispatchConditions() {

    a.s_conditions.length = 0
}
disable() {

    return this._disabled = !0,
    this
}
enable() {

    return this._disabled = !1,
    this
}
dispatch(e) {

    if (this._disposed  ||  this._disabled) return this;
    const t = this._eventsCallback.slice(),
    o = t.length;
    if (!o) return this;
    for (let t = 0, o = a.s_conditions.length; t < o; t++) {

        const o = a.s_conditions[t];
        if (o  &&  !o(this, e)) return this
    }
for (let i = 0; i < o; i++) {

    const o = t[i];
    try {

        o.thisTarget ? o.fn.call(o.thisTarget, new s(e, this.defaultTarget)) : o.fn(new s(e, this.defaultTarget))
    } catch (e) {

    log.error(e, "HSCore.Signal.Error")
}
}
return this
}
listen(e, t) {

    if (this._disposed  ||  !e) return this;
    const o = t  ||  this.defaultTarget;
    return -1  !=  this._eventsCallback.findIndex((t => t.fn   == =  e  &&  t.thisTarget   == =  o))  ||  this._eventsCallback.push({

        fn: e,
        thisTarget: o
    }),
this
}
unlisten(e, t) {

    if (this._disposed  ||  !this._eventsCallback) return this;
    const o = t  ||  this.defaultTarget,
    i = this._eventsCallback.findIndex((t => t.fn   == =  e  &&  t.thisTarget   == =  o));
    return -1  !=  i  &&  this._eventsCallback.splice(i, 1),
    this
}
unlistenAll() {

    return this._eventsCallback  &&  (this._eventsCallback.length = 0),
    this
}
dispose() {

    this._disposed  ||  (this._disposed = !0, this.unlistenAll(), this._eventsCallback = void 0, this.defaultTarget = void 0)
}
}
t.Signal = a,
a.s_conditions = [];
class s {

    constructor(e, t) {

        this.type = "signal",
        this.target = t,
        this.currentTarget = this.target,
        this.data = e
    }
}
t.SignalEvent = s,
t.SignalHook = class {

    constructor(e) {

        this.listenerToCallbackFn = new Map,
        this.groupMap = new Map,
        this._defaultListernerScope = e
    }
listen(e, t, o) {

    if (!e) return this;
    e.listen(t, this._defaultListernerScope);
    let i = this.listenerToCallbackFn.get(e);
    if (i  ||  (i = [], this.listenerToCallbackFn.set(e, i)), i.push(t), o) {

        let i = this.groupMap.get(o);
        i  ||  (i = [], this.groupMap.set(o, i)),
        i.push({

            signal: e,
            callback: t
        })
}
return this
}
unlisten(e, t) {

    const o = t ? [t] : this.listenerToCallbackFn.get(e)  ||  [],
    i = this.listenerToCallbackFn.get(e),
    n = o.length;
    for (let t = 0; t < n; t++) {

        const n = o[t];
        e.unlisten(n, this._defaultListernerScope),
        i  &&  i.splice(i.indexOf(n), 1)
    } (!t  ||  i  &&  0   == =  i.length)  &&  this.listenerToCallbackFn.delete(e);
const r = Array.from(this.groupMap.keys()),
a = r.length;
for (let e = 0; e < a; e++) {

    const t = r[e],
    i = this.groupMap.get(t).filter((e => -1  ! ==   o.indexOf(e.signal)));
    this.groupMap.set(t, i)
}
return this
}
unlistenGroup(e) {

    const t = this.groupMap.get(e);
    if (!t) return;
    this.listenerToCallbackFn.delete(e);
    const o = t.length;
    for (let e = 0; e < o; e++) {

        const o = t[e];
        o.signal.unlisten(o.callback, this._defaultListernerScope),
        this.listenerToCallbackFn.delete(o.signal)
    }
return this.groupMap.delete(e),
this
}
unlistenAll() {

    const e = Array.from(this.listenerToCallbackFn.keys()),
    t = e.length;
    for (let o = 0; o < t; o++) {

        const t = e[o];
        let i = this.listenerToCallbackFn.get(t);
        i = i  ||  [];
        const n = i.length;
        for (let e = 0; e < n; e++) {

            const o = i[e];
            t.unlisten(o, this._defaultListernerScope)
        }
}
return this.listenerToCallbackFn.clear(),
this.groupMap.clear(),
this
}
dispose() {

    this.unlistenAll(),
    this._defaultListernerScope = void 0,
    this.listenerToCallbackFn = void 0
}
}
}
