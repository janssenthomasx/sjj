/**
 * Module: CompositeRequest
 * Original ID: 17535
 * Exports: CompositeRequest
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
t.CompositeRequest = void 0;
const n = o(46382);
class r extends n.Request {

    constructor(e = []) {

        super(),
        this._subRequests = e
    }
append(e) {

    return this._subRequests.push(e),
    this
}
getActiveRequest() {

    return this._activeRequest
}
onCommit() {

    this._subRequests.forEach((e => {

        e.isCommitted  ||  (this._activeRequest = e, e.commit(), this._activeRequest = void 0)
    }));
const e = _.last(this._subRequests);
if (e) return e.result
}
onCommitAsync() {

    return i(this, void 0, void 0, (function* () {

        for (let e = 0; e < this._subRequests.length; e++) {

            const t = this._subRequests[e];
            if (t.isCommitted) return;
            this._activeRequest = t, yield t.commitAsync(), this._activeRequest = void 0
        }
    const e = _.last(this._subRequests);
    if (e) return e.result
}))
}
onUndo() {

    for (let e = this._subRequests.length - 1; e  >=  0; e--) {

        const t = this._subRequests[e];
        this._activeRequest = t,
        t.undo(),
        this._activeRequest = void 0
    }
}
onRedo() {

    this._subRequests.forEach((e => {

        this._activeRequest = e, e.redo(), this._activeRequest = void 0
    }))
}
get subRequests() {

    return this._subRequests
}
}
t.CompositeRequest = r
}
