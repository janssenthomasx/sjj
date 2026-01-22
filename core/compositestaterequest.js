/**
 * Module: CompositeStateRequest
 * Original ID: 81366
 * Exports: CompositeStateRequest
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
t.CompositeStateRequest = void 0;
const n = o(85425);
class r extends n.StateRequest {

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
if (super.onCommit(), e) return e.result
}
onCommitAsync() {

    const e = Object.create(null, {

        onCommitAsync: {

            get: () => super.onCommitAsync
        }
});
return i(this, void 0, void 0, (function* () {

    for (let e = 0; e < this._subRequests.length; e++) {

        const t = this._subRequests[e];
        if (t.isCommitted) return;
        this._activeRequest = t, yield t.commitAsync(), this._activeRequest = void 0
    }
const t = _.last(this._subRequests);
if (yield e.onCommitAsync.call(this), t) return t.result
}))
}
get subRequests() {

    return this._subRequests
}
}
t.CompositeStateRequest = r
}
