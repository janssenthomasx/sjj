/**
 * Module: IGraphicsData
 * Original ID: 75312
 * Exports: BaseObject, IGraphicsData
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
t.BaseObject = t.IGraphicsData = void 0;
const n = o(30522),
r = o(19533);
Object.defineProperty(t, "IGraphicsData", {

    enumerable: !0,
    get: function () {

        return r.IGraphicsData
    }
}),
t.BaseObject = class {

    constructor(e, t, o) {

        this.childNodes = new Map,
        this.positionDirty = !0,
        this.needUpdateMatrix = !0,
        this._previewData = null,
        this._cachedData = {

            objects: [],
            meshDefs: []
        },
    this._updateCacheDataPromise = null,
    this._matrixLocal = new THREE.Matrix4,
    this._matrixWorld = new THREE.Matrix4,
    this._geometryDirty = !0,
    this.signalHook = new HSCore.Util.SignalHook(this),
    this.entity = e,
    this.context = t,
    this.parent = o,
    this.context.objectMap  &&  this.context.objectMap.set(this.getEntityID(), this),
    this.init(),
    this.entity  &&  this.signalHook.listen(e.signalChildAdded, this.onChildAdded).listen(e.signalChildRemoved, this.onChildRemoved).listen(e.signalDirty, this._entityDirtied).listen(e.signalFlagChanged, this._entityFlagChanged).listen(e.signalParentReplaced, this.onParentReplaced)
}
set geometryDirty(e) {

    this._geometryDirty = e
}
get geometryDirty() {

    return this._geometryDirty
}
getEntityID() {

    return this.entity ? this.entity.id : -1
}
init() {

    this.onInit()
}
_entityDirtied(e) {

    const t = this.getEntityID();
    if (e.data.type   == =  n.EntityEventType.Geometry  ||  e.data.type   == =  n.EntityEventType.Material) {

        if (this.geometryDirty = !0, this.positionDirty = !0, this._previewData = null, this._updateCacheDataPromise = null, this.needUpdateMatrix = !0, this.entity instanceof HSCore.Model.ParametricModel) {

            const e = this.entity.getUniqueParent();
            if (e) {

                const t = this.context.objectMap.get(e.id);
                t  &&  this.context.dirtyObjectMap.set(e.id, t),
                this.context.removeHighResolutionGraphicsData(e.id)
            }
    } else this.context.dirtyObjectMap.set(t, this),
this.context.removeHighResolutionGraphicsData(t);
this.onEntityDirty(e)
} else if (e.data.type   == =  n.EntityEventType.Position) {

if (this.needUpdateMatrix = !0, this.positionDirty = !0, this.entity instanceof HSCore.Model.ParametricModel) {

    const e = this.entity.getUniqueParent();
    if (e) {

        const t = this.context.objectMap.get(e.id);
        t  &&  this.context.dirtyObjectMap.set(e.id, t),
        this.context.removeHighResolutionGraphicsData(e.id)
    }
} else this.context.dirtyObjectMap.set(t, this),
this.context.removeHighResolutionGraphicsData(t);
this.onEntityDirty(e)
}
}
_entityFlagChanged(e) {

    if (e.data.flag   == =  HSCore.Model.EntityFlagEnum.hidden)
    if (this.entity instanceof HSCore.Model.ParametricModel) {

        const e = this.entity.getUniqueParent();
        if (e) {

            const t = this.context.objectMap.get(e.id);
            t  &&  this.context.dirtyObjectMap.set(e.id, t)
        }
} else this.context.dirtyObjectMap.set(this.getEntityID(), this)
}
get matrix() {

    return this._matrixLocal
}
get matrixWorld() {

    return this._matrixWorld
}
get geometry() {

    return this._cachedData
}
needGenerateHighResolutionData() {

    return !1
}
getPreviewData() {

    return this._previewData  ||  (this._previewData = this.toPreviewData()),
    this._previewData
}
getGeometryDataAsync(e = !1) {

    return i(this, void 0, void 0, (function* () {

        return this.update(e), this._cachedData
    }))
}
getModelMatrix() {

    return this._matrixLocal
}
updateWorldMatrix(e) {

    if (!e  &&  !this.needUpdateMatrix) return;
    const t = this.getModelMatrix().clone();
    let o = this.parent;
    for (; o;) o.matrix  &&  t.premultiply(o.matrix),
    o = o.parent;
    this._matrixWorld = t,
    this.needUpdateMatrix = !1
}
onChildAdded(e) {

    const t = e.data.entity;
    t  &&  this.createViewModel(t)
}
onChildRemoved(e) {

    const t = e.data.entity;
    if (!t) return;
    const o = this.childNodes  &&  this.childNodes.get(t.id);
    o  &&  (this.childNodes  &&  this.childNodes.delete(t.id), o.clear())
}
onEntityDirty(e) {

}
createViewModel(e) {

    if (!this.context.createViewModel) return;
    const t = this.context.createViewModel(e, this);
    t  &&  this.childNodes  &&  this.childNodes.set(e.id, t)
}
_updateCacheDataAsync() {

    return i(this, void 0, void 0, (function* () {

        this._cachedData  &&  this.context.removeGraphicsData(this.entity.id), this.onUpdate();
        const e = this.isValid();
        this._cachedData = HSConstants.Config.FgiEnable ? e ? yield this.toGraphicsDataAsync() : null : {

            objects: [],
            meshDefs: []
        }, this._cachedData  &&  this.context.setGraphicsData(this.entity.id, this._cachedData.objects, this._cachedData.meshDefs), this.context.dirtyObjectMap.delete(this.getEntityID())
}))
}
updateAsync(e, t = !1) {

    return i(this, void 0, void 0, (function* () {

        if (this.geometryDirty  ||  e) {

            try {

                this._updateCacheDataPromise  ||  (this._updateCacheDataPromise = t ? this._updateHighResolutionCacheDataAsync() : this._updateCacheDataAsync()), yield this._updateCacheDataPromise
            } catch (e) {

            throw e
        } finally {

        this._updateCacheDataPromise = null
    }
this.geometryDirty = !1;
const o = [];
this.childNodes  &&  this.childNodes.forEach((i => {

    o.push(i.updateAsync(e, t))
})), yield Promise.all(o)
}
this.positionDirty  &&  (this.onUpdatePosition(), this.positionDirty = !1)
}))
}
_updateHighResolutionCacheDataAsync() {

    return i(this, void 0, void 0, (function* () {

        this.context.removeHighResolutionGraphicsData(this.entity.id);
        const e = this.isValid() ? yield this.toGraphicsDataAsync(!0) : void 0;
        e  &&  this.isValid()  &&  this.context.setHighResolutionGraphicsData(this.entity.id, e.objects, e.meshDefs)
    }))
}
isValid() {

    if (!this.entity) return !1;
    const e = t => !!t  &&  (!!t.isRoot()  ||  !t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden | HSCore.Model.EntityFlagEnum.removed)  &&  Object.values(t.parents).some((t => e(t))));
    return e(this.entity)
}
update(e = !1) {

    const t = this.isValid();
    (this.geometryDirty  ||  e  ||  !this._cachedData)  &&  (this._cachedData  &&  this.context.removeGraphicsData(this.entity.id), this.onUpdate(), this._cachedData = HSConstants.Config.FgiEnable ? t ? this.toGraphicsData() : null : {

        objects: [],
        meshDefs: []
    }, this.context.dirtyObjectMap.delete(this.getEntityID()), this._cachedData  &&  this.context.setGraphicsData(this.entity.id, this._cachedData.objects, this._cachedData.meshDefs), this.geometryDirty = !1, t  &&  this.childNodes  &&  this.childNodes.forEach((function (e) {

    e.update()
}))),
this.positionDirty  &&  t  &&  (this.onUpdatePosition(), this.positionDirty = !1)
}
updateRoomCustomAttrs() {

    return {
    }
}
onUpdate(e) {

}
onUpdatePosition(e) {

}
onInit() {

}
toGraphicsData(e = !1) {

    return {

        objects: [],
        meshDefs: []
    }
}
toGraphicsDataAsync(e = !1) {

    return i(this, void 0, void 0, (function* () {

        return this.toGraphicsData(e)
    }))
}
toPreviewData() {

    return {

        objects: [],
        meshDefs: []
    }
}
clear() {

    const e = this.context.objectMap.get(this.getEntityID());
    e  &&  this  ==  e  &&  (this.context.objectMap.delete(this.getEntityID()), this.context.dirtyObjectMap.delete(this.getEntityID())),
    this.childNodes  &&  this.childNodes.forEach((e => {

        e.clear()
    })),
this.onCleanup()
}
clearCache() {

    this.childNodes  &&  this.childNodes.forEach((function (e) {

        e.clearCache()
    })),
this._cachedData  &&  (this.context.removeGraphicsData(this.entity.id), this._cachedData = null)
}
onCleanup() {

    this._cachedData  &&  (this.context.removeGraphicsData(this.entity.id), this._cachedData = null),
    this.childNodes  &&  (this.childNodes.clear(), this.childNodes = void 0),
    this.entity = void 0,
    this.signalHook  &&  (this.signalHook.dispose(), this.signalHook = void 0)
}
traverse(e, t) {

    e  &&  (e.call(t, this), this.childNodes  &&  this.childNodes.forEach((function (o) {

        o.traverse(e, t)
    })))
}
onParentReplaced(e) {

}
dirtyGraph() {

    this.geometryDirty = !0,
    this._previewData = null,
    this._updateCacheDataPromise = null,
    this.parent  &&  this.parent.dirtyGraph  &&  this.parent.dirtyGraph()
}
}
}
