/**
 * Module: GenericTree
 * Original ID: 87593
 * Exports: GenericTree
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GenericTree = void 0;
const i = o(92589);
class n {

    constructor() {

        this._idMap = new Map
    }
get root() {

    return this._root
}
set root(e) {

    this._root = e,
    this._idMap = new Map,
    e  &&  this._traverseIdMap(e)
}
addMap(e) {

    (Array.isArray(e) ? e : [e]).forEach((e => {

        this._idMap.has(e.id)  ||  this._idMap.set(e.id, e)
    }))
}
_traverseIdMap(e) {

    this._idMap.set(e.id, e),
    e.childNodes.forEach((e => this._traverseIdMap(e)))
}
removeMap(e) {

    (Array.isArray(e) ? e : [e]).forEach((e => {

        this._idMap.delete(e.id)
    }))
}
clone() {

    var e;
    const t = new n;
    return t.root = null   == =  (e = this.root)  ||  void 0   == =  e ? void 0 : e.clone(),
    t
}
dump() {

    var e;
    return {

        rt: null   == =  (e = this.root)  ||  void 0   == =  e ? void 0 : e.dump()
    }
}
static load(e) {

    const t = new n;
    return e.rt  &&  (t.root = i.GenericNode.load(e.rt)),
    t
}
find(e) {

    return this._idMap.get(e)
}
}
t.GenericTree = n
}
