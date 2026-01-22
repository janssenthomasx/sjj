/**
 * Module: Association
 * Original ID: 66605
 * Exports: AssociationBase, Association
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AssociationBase = t.Association = void 0;
const o = new Map;
class i {

    constructor(e, t) {

        this.id = e,
        this.generateId(),
        this._entity = t,
        this._targets = new Map
    }
static registerClass(e, t) {

    t.prototype._Class = e,
    o.set(e, t)
}
static getClassByType(e) {

    return o.get(e)
}
get Class() {

    return this._Class
}
bind(e) {

    if (e) return this._targets.set(e.id, e),
    this
}
unbind(e) {

    const t = e.id  ||  e;
    return this._targets.delete(t),
    this
}
unbindAll() {

    this._targets.clear()
}
clear() {

    this.unbindAll()
}
generateId() {

    this.id = HSCore.Util.IDGenerator.generate(this.id, HSCore.Util.IDGeneratorType.Association)
}
get entity() {

    return this._entity
}
get targets() {

    return Array.from(this._targets.values())
}
get firstTarget() {

    return this.targets[0]
}
isValid() {

    for (const e of this.targets)
    if (Object.keys(e.parents).length < 1) return !1;
    return !0
}
dump(e) {

    return {

        l: HSConstants.ClassLNameToSName.get(this.Class),
        id: this.id,
        entity: this._entity.id,
        targets: this.targets.map((e => e.id))
    }
}
load(e, t, o) {

    this._entity = t.entities[e.entity];
    const i = HSCore.Doc.getDocManager().activeDocument;
    !this._entity  &&  o  &&  (this._entity = i.getEntityById(e.entity)),
    e.targets.forEach((e => {

        let n = t.entities[e];
        o  &&  !n  &&  (n = i.getEntityById(e)), this._targets.set(n.id, n)
    }), this)
}
compute(e = !0) {

}
}
t.AssociationBase = i,
t.Association = class extends i {

}
}
