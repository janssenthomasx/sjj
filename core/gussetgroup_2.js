/**
 * Module: GussetGroup
 * Original ID: 97027
 * Exports: GussetGroup
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GussetGroup = void 0;
const i = o(24567),
n = o(47847),
r = o(73196);
class a extends i.Entity {

    constructor(e) {

        super(e),
        this._signalHook = new HSCore.Util.SignalHook(this)
    }
destroy() {

    this._disposed  ||  (this._signalHook.dispose(), super.destroy())
}
needDump() {

    return !1
}
canTransact() {

    return !1
}
onChildDirty(e, t) {

    this.dirty(t, t  &&  t.options)
}
listenLayer(e) {

    this._signalHook.listen(e.signalChildAdded, this._onFaceEntityAdded.bind(this), void 0)
}
listenPMModel(e) {

    this._signalHook.listen(e.signalChildAdded, this._onFaceEntityAdded.bind(this), void 0),
    this._signalHook.listen(e.signalChildRemoved, this._onFaceEntityRemoved.bind(this), void 0)
}
_listenFaceEntity(e) {

    this._signalHook.listen(e.signalRemoved, this._onFaceEntityRemoved.bind(this), e)
}
_unlistenFaceEntity(e) {

    this._signalHook.unlistenGroup(e)
}
_onFaceEntityAdded(e) {

    const t = e  &&  e.data  &&  e.data.entity;
    if (t)
    if (t instanceof HSCore.Model.CustomizedModel) t.faceMaterials.forEach(((e, t) => {

        const o = e  &&  e.mixpaint;
        o  &&  (o.faceId = t, this.dirtySurface(e.mixpaint))
    }), this);
else if (t instanceof HSCore.Model.Wall  ||  t instanceof HSCore.Model.Slab) t.forEachFace((e => {

    const t = e.material,
    o = t  &&  t.mixpaint;
    o  &&  this.dirtySurface(o)
}));
else if (t instanceof HSCore.Model.CustomizedPMInstanceModel) e.data.parent.getGussetMaterials().forEach(((e, t) => {

    const o = e  &&  e.mixpaint;
    o  &&  (o.faceId = t, this.dirtySurface(e.mixpaint))
}), this);
else if (t instanceof HSCore.Model.NCustomizedFeatureModel)
for (const [e, o] of t.facematerialmap) {

    const t = o.material.mixpaint;
    t  &&  (t.faceId = e, this.dirtySurface(t))
}
}
_onFaceEntityRemoved(e) {

    const t = e  &&  e.data  &&  e.data.entity;
    if (!t) return;
    let o = e => e.faceEntity   == =  t;
    if (t instanceof HSCore.Model.CustomizedPMInstanceModel) {

        const i = e.data.parent;
        o = e => {

            const o = i.getFaceInstanceEntity(e.faceId);
            return e.faceEntity   == =  i  &&  t   == =  o
        }
}
this._unlistenFaceEntity(t),
Object.values(this.children).forEach((e => {

    o(e)  &&  this.removeChild(e)
}))
}
addSurface(e, t) {

    const o = new n.GussetSurface(e, t);
    return this.addChild(o),
    this._listenFaceEntity(e),
    o
}
removeSurface(e, t) {

    const o = this.findSurface(e, t);
    return o  &&  (this.removeChild(o), this._unlistenFaceEntity(e)),
    o
}
findSurface(e, t) {

    return Object.values(this.children).find((o => o.equalsSurface(e, t)))
}
dirtySurface(e, t) {

    if (!e) return;
    const o = new r.MixPaintDecorator(e).hasGussetModelRegions(),
    i = a.getGussetSurfaceParams(this.doc, e);
    for (let e = 0, n = i.length; e < n; ++e) {

        const n = i[e];
        let r = this.findSurface(n.faceEntity, n.faceId);
        r ? r.onFaceEntityDirty(t) : o  &&  (r = this.addSurface(n.faceEntity, n.faceId), r.onFaceEntityDirty(t))
    }
}
static getGussetSurfaceParams(e, t) {

    const o = [],
    i = t.faceEntity,
    n = i instanceof HSCore.Model.Face,
    r = t.faceGroup;
    if (r.faceGroupId  &&  n) {

        const t = r.getFaceIds(),
        i = t.length;
        for (let n = 0; n < i; ++n) {

            const i = e.getEntityById(t[n]);
            i  &&  o.push({

                faceEntity: i
            })
    }
} else {

const e = n ? void 0 : t.faceId;
o.push({

    faceEntity: i,
    faceId: e
})
}
return o
}
static getGussetGroup(e) {

    let t;
    if (t = e instanceof HSCore.Model.CustomizedPMModel ? HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer : HSCore.Util.Layer.getEntityLayer(e), !t) return;
    let o = t.gussetGroup;
    return o ? o.hasParent(t)  ||  t.addChild(o) : (o = new a, t.gussetGroup = o, e instanceof HSCore.Model.CustomizedPMModel ? o.listenPMModel(e) : o.listenLayer(t)),
    o
}
static removeGussetSurface(e) {

    const t = e.faceEntity,
    o = a.getGussetGroup(t);
    if (!o) return;
    const i = a.getGussetSurfaceParams(o.doc, e);
    for (let e = 0, t = i.length; e < t; ++e) {

        const t = i[e];
        o.removeSurface(t.faceEntity, t.faceId)
    }
}
static dirtyGussetSurface(e, t) {

    if (!e) return;
    const o = a.getGussetGroup(e.faceEntity);
    o  &&  o.dirtySurface(e, t)
}
}
t.GussetGroup = a,
i.Entity.registerClass(HSConstants.ModelClass.GussetGroup, a)
}
