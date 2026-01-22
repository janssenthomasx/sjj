/**
 * Module: Request
 * Original ID: 46382
 * Exports: Request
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
t.Request = void 0;
const n = o(55995),
r = o(55173);
t.Request = class {

    constructor() {

        this.type = "",
        this.isCommitted = !1,
        this.result = void 0,
        this.args = [],
        this.messages = [],
        this.signalComposed = new n.Signal(this)
    }
activate() {

    this.onActivate()
}
onActivate() {

}
abort() {

    this.onAbort(),
    this.messages = []
}
commit() {

    return this.onPreCommit(),
    this.result = this.onCommit(),
    this.onPostCommit(),
    this.isCommitted = !0,
    this.messages = [],
    this.result
}
commitAsync() {

    return i(this, void 0, void 0, (function* () {

        return yield this.onPreCommitAsync(), this.result = yield this.onCommitAsync(), yield this.onPostCommitAsync(), this.isCommitted = !0, this.result
    }))
}
dispose() {

}
undo() {

    this.onUndo()
}
redo() {

    this.onRedo()
}
compose(e) {

    let t = e.getComposeSpec();
    t.type  ||  (t = {

        type: e.type,
        data: t
    });
const o = this.onCompose(t, e);
return o  &&  (this.result = e.result, this.signalComposed.dispatch({

    composedRequest: this,
    otherRequest: e
})),
o
}
receive(e, t) {

    const o = {

        msg: e,
        param: t
    };
return this.messages.push(o),
this.onReceive(e, t)
}
receiveAsync(e, t) {

    return i(this, void 0, void 0, (function* () {

        const o = {

            msg: e,
            param: t,
            async: !0
        };
    return this.messages.push(o), yield this.onReceiveAsync(e, t)
}))
}
onReceive(e, t) {

    return !1
}
onReceiveAsync(e, t) {

    return i(this, void 0, void 0, (function* () {

        return !1
    }))
}
onAbort() {

    this.undo()
}
onPreCommit() {

}
onCommit() {

}
onPostCommit() {

}
onPreCommitAsync() {

    return i(this, void 0, void 0, (function* () {

        this.onPreCommit()
    }))
}
onCommitAsync() {

    return i(this, void 0, void 0, (function* () {

        return this.onCommit()
    }))
}
onPostCommitAsync() {

    return i(this, void 0, void 0, (function* () {

        this.onPostCommit()
    }))
}
onUndo() {

}
onRedo() {

}
static preCreate(e) {

    return i(this, void 0, void 0, (function* () {

    }))
}
static stringifyRequestArgs(e) {

}
static stringifyRequestArgsAsync(e) {

    return i(this, void 0, void 0, (function* () {

    }))
}
static parseRequestArgs(e) {

}
static parseRequestArgsAsync(e) {

    return i(this, void 0, void 0, (function* () {

    }))
}
static stringifyReceiveMsgs(e) {

}
static stringifyReceiveMsgsAsync(e) {

    return i(this, void 0, void 0, (function* () {

    }))
}
static parseReceiveMsgs(e) {

}
static parseReceiveMsgsAsync(e) {

    return i(this, void 0, void 0, (function* () {

    }))
}
canTransact() {

    return !1
}
blockSignal(e, t) {

    return !1
}
transact(e, t = "", o = r.EntityTransactionType.Modification, i = {
}) {

}
onCompose(e, t) {

    return !1
}
getComposeSpec() {

    return this.args  ||  []
}
getDescription() {

    return ""
}
isInteractive() {

    return !1
}
getCategory() {

    return ""
}
}
}
