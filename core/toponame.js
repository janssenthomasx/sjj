/**
 * Module: TopoName
 * Original ID: 88992
 * Exports: TopoName
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TopoName = void 0;
class o {

    constructor(e, t, o, i, n) {

        this.sourceId = e,
        this._type = t,
        this._index = o,
        this._sourceIndex = i,
        this._isSameDirection = n
    }
set index(e) {

    this._index = e
}
get index() {

    return void 0  ! ==   this._index ? this._index : 0
}
get type() {

    return this._type  ||  ""
}
get sourceIndex() {

    return void 0   == =  this._sourceIndex ? -1 : this._sourceIndex
}
get id() {

    let e = `${
        this.sourceId
    }_${
    this.type
}_${
this.index
}_${
this.sourceIndex
}`;
return void 0  ! ==   this._isSameDirection  &&  (e = `${
    e
}_${
this._isSameDirection
}`),
e
}
get isSameDirection() {

    return this._isSameDirection
}
clone() {

    return new o(this.sourceId, this._type, this._index, this._sourceIndex, this._isSameDirection)
}
dump() {

    return {

        sId: this.sourceId,
        t: this._type,
        i: this._index,
        sI: this._sourceIndex,
        sD: this._isSameDirection
    }
}
static load(e) {

    return new o(e.sId, e.t, e.i, e.sI, e.sD)
}
}
t.TopoName = o
}
