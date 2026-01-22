/**
 * Module: BatchRequest
 * Original ID: 70498
 * Exports: BatchRequest
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BatchRequest = void 0;
const i = o(46382);
class n extends i.Request {

    constructor(e = []) {

        super(),
        this._subRequests = e
    }
getActiveRequest() {

    return this._activeRequest
}
onCommit() {

    const e = _.last(this._subRequests);
    if (e) return e.result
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
getComposeSpec() {

    return {

        type: HSConstants.RequestType.Batch,
        data: this._subRequests
    }
}
onCompose(e, t) {

    if (e.type   == =  HSConstants.RequestType.Batch) {

        const t = e.data;
        this.compose(t[0]),
        this._subRequests = this._subRequests.concat(t.slice(1))
    } else {

    const o = _.last(this._subRequests);
    !t  ||  o  &&  o.onCompose(e)  ||  this._subRequests.push(t)
}
return !0
}
get subRequests() {

    return this._subRequests
}
filterRequests(e) {

    this._subRequests = this._subRequests.filter(e)
}
}
t.BatchRequest = n
}
