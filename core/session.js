/**
 * Module: Session
 * Original ID: 48711
 * Exports: Session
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
t.Session = void 0;
const n = o(70498),
r = o(55173);
t.Session = class {

    constructor(e, t) {

        this._undoStack = [],
        this._redoStack = [],
        this._transMgr = e,
        this._maxUndoStep = null  ==  t ? void 0 : t.maxUndoStep,
        this._toRequestFilter = null  ==  t ? void 0 : t.toRequestFilter
    }
get activeRequest() {

    return this._activeRequest
}
set activeRequest(e) {

    this._activeRequest = e
}
canUndo() {

    return this._undoStack.length > 0
}
canRedo() {

    return this._redoStack.length > 0
}
peekNextUndoRequest() {

    return this._undoStack[this._undoStack.length - 1]
}
peekNextRedoRequest() {

    return this._redoStack[this._redoStack.length - 1]
}
undo() {

    const e = this._undoStack.pop();
    if (!e) return;
    const t = this._activeRequest;
    this._activeRequest = e,
    e.undo(),
    this._activeRequest = t,
    this._redoStack.push(e)
}
redo() {

    const e = this._redoStack.pop();
    if (!e) return;
    const t = this._activeRequest;
    this._activeRequest = e,
    e.redo(),
    this._activeRequest = t,
    this._undoStack.push(e)
}
abort(e) {

    e.abort(),
    this._activeRequest = void 0
}
postCommit(e, t = !1) {

    var o;
    if (t) {

        const t = this._undoStack.pop();
        t  &&  (e = this.composeRequests([t, e]))
    }
const i = null  ! ==   (o = this._maxUndoStep)  &&  void 0  ! ==   o ? o : this._transMgr.maxUndoStep;
this._undoStack.length  >=  i  &&  this._undoStack.shift(),
0  ! ==   i  &&  this._undoStack.push(e),
this._redoStack.length = 0,
this._activeRequest = void 0
}
commit(e, t = !1) {

    let o;
    return e.isCommitted  ||  (o = e.commit()),
    this.postCommit(e, t),
    o
}
commitAsync(e, t = !1) {

    return i(this, void 0, void 0, (function* () {

        let o;
        return e.isCommitted  ||  (o = yield e.commitAsync()), this.postCommit(e, t), o
    }))
}
transact(e, t = "", o = r.EntityTransactionType.Modification, i = {
}) {

let n = this._activeRequest;
n  &&  "function"  ==  typeof n.getActiveRequest  &&  (n = n.getActiveRequest()),
n  &&  n.canTransact()  &&  n.transact(e, t, o, i)
}
toRequest() {

    let e = null;
    const t = this.toRequests();
    switch (t.length) {

        case 0:
        break;
        case 1:
        e = t[0];
        break;
        default:
        e = this.composeRequests(t)
    }
return e
}
toRequests() {

    return this._toRequestFilter ? this._undoStack.filter((e => !(e instanceof n.BatchRequest  &&  (e.filterRequests(this._toRequestFilter), !e.subRequests.length))  &&  this._toRequestFilter(e))) : this._undoStack
}
composeRequests(e) {

    const t = this._transMgr;
    return e.reduce((function (e, o) {

        return e.compose(o) ? e : t.createRequest(HSConstants.RequestType.Batch, [
            [e, o]
        ])
}))
}
reset() {

    this._undoStack = [],
    this._redoStack = [],
    this._activeRequest = void 0
}
getUndoStack(e) {

    return this._undoStack.map(e)
}
getRedoStack(e) {

    return this._redoStack.map(e)
}
}
}
