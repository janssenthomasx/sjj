/**
 * Module: Manager
 * Original ID: 23464
 * Exports: Manager
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Manager = void 0;
const n = o(48711),
r = o(55995),
a = o(55173),
s = o(41861);
class l {

    constructor() {

        this._enabled = !0,
        this._blocked = !1,
        this._suppressed = !1,
        this._undoStepCount = 25,
        this._reqByType = new Map,
        this._reqParamAdapterByType = new Map,
        this._enableBlockSignals = !1,
        this._blockedSignals = [],
        this.signalAborting = new r.Signal(this),
        this.signalAborted = new r.Signal(this),
        this.signalCommitting = new r.Signal(this),
        this.signalCommitted = new r.Signal(this),
        this.signalUndoRedoStateChanged = new r.Signal(this),
        this.signalUndoing = new r.Signal(this),
        this.signalUndone = new r.Signal(this),
        this.signalRedoing = new r.Signal(this),
        this.signalRedone = new r.Signal(this),
        this.signalCreated = new r.Signal(this),
        this.clear(!1),
        this.signalDispatchCondition = this.signalDispatchCondition.bind(this),
        r.Signal.addGlobalDispatchCondition(this.signalDispatchCondition)
    }
get maxUndoStep() {

    return this._undoStepCount
}
get suppressed() {

    return this._suppressed
}
set suppressed(e) {

    this._suppressed = e
}
get activeRequest() {

    return this._activeSession ? this._activeSession.activeRequest : void 0
}
getLatestCommittedRequest() {

    return this._defaultSession.peekNextUndoRequest()
}
getLatestCommittedSessionRequest() {

    return this._activeSession.peekNextUndoRequest()
}
clear(e = !0) {

    const t = new n.Session(this);
    this._defaultSession = t,
    this._activeSession = t,
    this._sessionStack = [t],
    this._undoRedoSessionStack = [t],
    e  &&  this.signalUndoRedoStateChanged.dispatch()
}
reset() {

    var e;
    null   == =  (e = this._getUndoRedoSession())  ||  void 0   == =  e  ||  e.reset(),
    this.signalUndoRedoStateChanged.dispatch()
}
register(e, t, o) {

    return this._register(e, t, o)
}
registerNgm(e, t, o) {

    return s.Logger.console.error("registerNgm is deprecated, use register instead!"),
    this.register(e, t, o)
}
_register(e, t, o) {

    const i = this._reqByType;
    if (Array.isArray(e)) e.forEach((e => {

        this.register.apply(this, e)
    }), this);
else if (t) return t.prototype.type = e,
i.set(e, t),
o  &&  this._reqParamAdapterByType.set(e, o),
this
}
createRequest(e, t, o = !0) {

    let i;
    if (t = t  ||  [], "string"  ==  typeof e) {

        if (i = e, !(e = this.getReqByType(e))) return;
        const o = this._reqParamAdapterByType.get(i);
        o  &&  (t = o(t))
    }
const n = Reflect.construct(e, t);
return i  &&  (n.type = i),
n.mgr = this,
n.args = t,
this._activeSession  &&  (this._activeSession.activeRequest = n),
n.activate(),
o  &&  this.signalCreated.dispatch({

    request: n
}),
n
}
getReqByType(e) {

    return this._reqByType.get(e)
}
abort(e) {

    if (!e) return;
    const t = this._activeSession;
    this.signalAborting.dispatch({

        request: e
    }),
t.abort(e),
this.signalAborted.dispatch({

    request: e
})
}
commit(e, t = !1) {

    if (!e) return;
    this._enabled  ||  (this._activeSession.activeRequest = void 0);
    const o = this._activeSession;
    this.signalCommitting.dispatch({

        request: e
    });
const i = o.commit(e, t);
return this.signalCommitted.dispatch({

    request: e
}),
o   == =  this._getUndoRedoSession()  &&  this.signalUndoRedoStateChanged.dispatch(),
i
}
commitAsync(e, t = !1) {

    return i(this, void 0, void 0, (function* () {

        if (!e) return;
        this._enabled  ||  (this._activeSession.activeRequest = void 0);
        const o = this._activeSession;
        this.signalCommitting.dispatch({

            request: e
        });
    const i = yield o.commitAsync(e, t);
    return this.signalCommitted.dispatch({

        request: e
    }), o   == =  this._getUndoRedoSession()  &&  this.signalUndoRedoStateChanged.dispatch(), i
}))
}
transact(e, t = "", o = a.EntityTransactionType.Modification, i = {
}) {

this._suppressed  ||  this._activeSession.transact(e, t, o, i)
}
startBlockSignals() {

    this._enableBlockSignals = !0
}
stopBlockSignals() {

    this._enableBlockSignals = !1
}
blockSignal(e, t) {

    return !!this._enableBlockSignals  &&  (this._blockedSignals.push({

        signal: e,
        data: t
    }), !0)
}
clearBlockedSignals() {

    this._blockedSignals.forEach((e => {

        const t = e.signal;
        t  &&  t.dispatch(e.data)
    })),
this._blockedSignals = []
}
startSession(e = {
}) {

const t = new n.Session(this, {

    maxUndoStep: e.maxUndoStep,
    toRequestFilter: e.toRequestFilter
});
return this._enabled  &&  (this._activeSession = t, this._sessionStack.push(t), !1  ! ==   e.undoRedo  &&  (this._undoRedoSessionStack.push(t), this.signalUndoRedoStateChanged.dispatch())),
{

    commit: (e = {
    }) => !(!this._enabled  ||  this._activeSession  ! ==   t  ||  (e = e  ||  {
}, this._commitSession(e.mergeRequest), 0)),
abort: () => !(!this._enabled  ||  this._activeSession  ! ==   t  ||  (this._abortSession(), 0)),
end: () => !(!this._enabled  ||  this._activeSession  ! ==   t  ||  (this._endSession(), 0)),
toRequest: () => {

    if (this._activeSession   == =  t) return this._activeSession.toRequest()
}
}
}
_commitSession(e) {

    if (1  ! ==   this.getSessionCount())
    if (!1  ! ==   e) {

        const e = this._activeSession.toRequest();
        this._terminateActiveSession(),
        e  &&  this.commit(e)
    } else {

    const e = this._activeSession.toRequests();
    this._terminateActiveSession(),
    e.forEach((e => {

        this.commit(e)
    }), this)
}
else l.logger.warning("commitSession when there is only default session in place")
}
_abortSession() {

    if (1   == =  this.getSessionCount()) return void l.logger.warning("endSession when there is only default session in place");
    const e = this._activeSession;
    for (; e.canUndo();) {

        const t = e.peekNextUndoRequest();
        this.signalUndoing.dispatch({

            request: t
        }),
    e.undo(),
    this.signalUndone.dispatch({

        request: t
    })
}
this._terminateActiveSession(e)
}
_endSession() {

    1  ! ==   this.getSessionCount() ? this._terminateActiveSession() : l.logger.warning("endSession when there is only default session in place")
}
_terminateActiveSession(e) {

    if (1   == =  this.getSessionCount()) return void l.logger.warning("endSession when there is only default session in place");
    if (e  &&  this._activeSession  !=  e) return;
    const t = this._activeSession;
    this._sessionStack.pop(),
    this._activeSession = _.last(this._sessionStack),
    t   == =  this._getUndoRedoSession()  &&  (this._undoRedoSessionStack.pop(), this.signalUndoRedoStateChanged.dispatch())
}
canUndo() {

    var e;
    return this._enabled  &&  !this._blocked  &&  (null   == =  (e = this._getUndoRedoSession())  ||  void 0   == =  e ? void 0 : e.canUndo())
}
canRedo() {

    var e;
    return this._enabled  &&  !this._blocked  &&  (null   == =  (e = this._getUndoRedoSession())  ||  void 0   == =  e ? void 0 : e.canRedo())
}
undo() {

    if (!this.canUndo()) return;
    this._prepareUndoRedo();
    const e = this._activeSession,
    t = e.peekNextUndoRequest();
    this.signalUndoing.dispatch({

        request: t
    }),
e.undo(),
this.signalUndone.dispatch({

    request: t
}),
this.signalUndoRedoStateChanged.dispatch()
}
redo() {

    if (!this.canRedo()) return;
    this._prepareUndoRedo();
    const e = this._activeSession,
    t = e.peekNextRedoRequest();
    this.signalRedoing.dispatch({

        request: t
    }),
e.redo(),
this.signalRedone.dispatch({

    request: t
}),
this.signalUndoRedoStateChanged.dispatch()
}
getSessionCount() {

    return this._sessionStack.length
}
_prepareUndoRedo() {

    const e = this._getUndoRedoSession();
    for (; e  ! ==   this._activeSession;) this._abortSession()
}
_getUndoRedoSession() {

    return _.last(this._undoRedoSessionStack)
}
enable() {

    this._enabled  ||  (this._enabled = !0, this._undoStepCount = 25)
}
disable() {

    this._enabled  &&  (this._enabled = !1, this._undoStepCount = 0, this.clear())
}
blockUndoRedo() {

    this._blocked  ||  (this._blocked = !0, this.signalUndoRedoStateChanged.dispatch())
}
unblockUndoRedo() {

    this._blocked  &&  (this._blocked = !1, this.signalUndoRedoStateChanged.dispatch())
}
signalDispatchCondition(e, t) {

    return !this.blockSignal(e, t)
}
getRequestStack(e) {

    try {

        return this._sessionStack.map((t => ({

            undo: t.getUndoStack(e),
            redo: t.getRedoStack(e)
        })))
} catch (e) {

s.Logger.console.warn(`Cannot get request stacks: ${
    e instanceof Error ? e.message : e
}`)
}
}
}
t.Manager = l,
l.logger = log.logger("HSCore.Transaction.Manager")
}
