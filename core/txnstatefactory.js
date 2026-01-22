/**
 * Module: TxnStateFactory
 * Original ID: 98096
 * Exports: TxnStateFactory
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TxnStateFactory = void 0;
const i = o(99768),
n = o(35285),
r = o(72664),
a = o(25396),
s = o(58317),
l = o(44427),
c = o(96287);
t.TxnStateFactory = class {

    constructor() {

    }
static createTxnState(e, t) {

    let o;
    return e instanceof HSCore.Model.Layer ? o = new a.LayerTxnState(e, t) : e instanceof HSCore.Model.CustomizedModel ? o = new c.CustomizedModelTxnState(e, t) : e instanceof HSCore.Model.CustomizedFeatureModel ? o = new n.CustomizedFeatureModelTxnState(e, t) : e instanceof HSCore.Model.Content ? o = new i.ContentTxnState(e, t) : e instanceof HSCore.Model.Vertex ? o = new s.VertexTxnState(e, t) : e instanceof HSCore.Model.Geom.RoomBuilder  &&  (o = new l.RoomBuilderTxnState(e, t)),
    o  ||  (o = new r.EntityTxnState(e, t)),
    o
}
}
}
