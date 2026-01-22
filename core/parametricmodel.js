/**
 * Module: ParametricModel
 * Original ID: 94331
 * Exports: ParametricModel
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricModel = void 0;
const i = o(75312),
n = o(23462),
r = o(87861);
class a extends i.BaseObject {

    constructor(e, t, o, i) {

        super(e, o, i),
        this._webCADDocument = new n.WebCadDocument,
        this.parentWebCADDoc = t
    }
onUpdate() {

    this._webCADDocument = new n.WebCadDocument
}
toGraphicsDataAsync() {

    const e = this.entity,
    t = e.getHost(),
    o = {

        entityId: e.ID,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    };
return this._webCADDocument.getGraphicsDataAsync().then((t => (t = t  ||  []).reduce((function (t, i) {

    t.meshDefs.push(r.Util.applyMaterialToUV(i, e.parameters.materialData));
    const n = r.Util.getMaterialObject(e.parameters.materialData);
    return t.objects.push(Object.assign({

        graphicsPath: o.entityId + "/" + i.meshKey,
        mesh: i.meshKey,
        material: n
    }, o)), t
}), {

meshDefs: [],
objects: []
})))
}
toGraphicsData() {

    const e = this.entity,
    t = e.getHost(),
    o = {

        entityId: e.ID,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    };
return this._webCADDocument.getGraphicsData().reduce((function (t, i) {

    t.meshDefs.push(r.Util.applyMaterialToUV(i, e.parameters.materialData));
    const n = r.Util.getMaterialObject(e.parameters.materialData);
    return t.objects.push(Object.assign({

        graphicsPath: o.entityId + "/" + i.meshKey,
        mesh: i.meshKey,
        material: n
    }, o)), t
}), {

meshDefs: [],
objects: []
})
}
onFlagChanged(e) {

}
}
t.ParametricModel = a
}
