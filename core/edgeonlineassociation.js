/**
 * Module: EdgeOnLineAssociation
 * Original ID: 62636
 * Exports: EdgeOnLineAssociation
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EdgeOnLineAssociation = void 0;
const i = o(39646);
class n extends i.AssociationBase {

    constructor(e, t) {

        super(e, t)
    }
compute(e = !0) {

    const t = this.entity,
    o = this.firstTarget;
    t  &&  o  &&  (o.from.set(t.from.x, t.from.y, void 0, e), o.to.set(t.to.x, t.to.y, void 0, e))
}
}
t.EdgeOnLineAssociation = n,
i.Association.registerClass(HSConstants.ModelClass.EdgeOnLineAssociation, n)
}
