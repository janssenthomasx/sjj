/**
 * Module: ConcealedWorkTube
 * Original ID: 49449
 * Exports: ConcealedWorkTube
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
t.ConcealedWorkTube = void 0;
const n = o(55256),
r = o(75312),
a = o(93596),
s = o(14908),
l = o(60585);
var c;
! function (e) {

    e[e.strongElec = 16735045] = "strongElec",
    e[e.weakElec = 3763966] = "weakElec",
    e[e.hotWater = 4653276] = "hotWater",
    e[e.coldWater = 4694913] = "coldWater"
}(c  ||  (c = {
}));
class d extends r.BaseObject {

    constructor(e, t, o) {

        super(e, t, o),
        this.hasArcTube = !1,
        this.entity  &&  this.signalHook.listen(e.signalFieldChanged, this.OnFieldChanged)
    }
OnFieldChanged(e) {

    if ("route"   == =  e.data.fieldName) {

        const t = this.getEntityID();
        this.geometryDirty = !0,
        this.needUpdateMatrix = !0,
        this.context.dirtyObjectMap.set(t, this),
        this.onEntityDirty(e)
    }
}
onUpdatePosition() {

    this.updateMatrix()
}
onUpdate() {

    this.updateMatrix()
}
toGraphicsData(e = !1) {

    return this.genGraphicData()
}
toGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        return this.genGraphicData()
    }))
}
genGraphicData() {

    const e = this.entity;
    if (e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)) return {

        objects: [],
        meshDefs: []
    };
const t = this.getBounding(),
o = this.getTubeMeshType(),
i = this.entity.route[0],
n = i  &&  i.isArc3d() ? i.getRadius() : void 0;
this.hasArcTube = !1;
let r = this.getMeshKey(e, o, n, this.hasArcTube);
const a = this.needInstance(o, this.hasArcTube),
c = {

    entityId: e.ID,
    graphicsPath: e.ID + r,
    type: HSConstants.GraphicsObjectType.Mesh,
    bounding: new Float32Array(t),
    material: this.getTubeMaterial(),
    component: void 0,
    parentSeekId: e.parentSeekId,
    mesh: r,
    seekId: "",
    instancedArraysEnabled: a,
    customAttrs: {
    }
},
d = {

    meshKey: r
};
let h = this.entity.diameter,
u = l.TubeMeshCreator.instance.getDefaultMesh(o, h, n);
if (u  ||  (1   == =  this.entity.nodeIds.length  &&  (this.entity.tree.getComponent(s.Model.CWHotWaterComp.Type)  ||  this.entity.tree.getComponent(s.Model.CWColdWaterComp.Type))  &&  (h  +=  .005), u = l.TubeMeshCreator.instance.createTube(e.route, h)), Object.assign(d, u), o   == =  l.TubeMeshTypeEnum.straight) {

    const t = !this.entity.isFlagOn(s.Model.CWFlagEnum.Moving, !0)  &&  l.TubeMeshCreator.instance.calculateCrossArc(this.entity);
    if (t  &&  1  ! ==   t.length) {

        this.hasArcTube = !0;
        const i = l.TubeMeshCreator.instance.createTube(t, h, !0);
        r = this.getMeshKey(e, o, n, this.hasArcTube);
        const a = e.ID + r,
        s = {

            mesh: r,
            instancedArraysEnabled: this.needInstance(o, this.hasArcTube),
            graphicsPath: a
        };
    Object.assign(d, i, {

        meshKey: r
    }),
Object.assign(c, s)
}
}
return this.updateMatrix(),
{

    objects: [c],
    meshDefs: u ? [d] : []
}
}
getBounding() {

    return l.TubeMeshCreator.instance.getBoundBox(this.getData(), this.getTubeMeshType())
}
getTubeMaterial() {

    let e = c.strongElec;
    const t = this.entity.tree;
    return t  &&  (t.getComponent(HSCore.Model.CWStrongElecComp.Type) ? e = c.strongElec : t.getComponent(HSCore.Model.CWWeakElecComp.Type) ? e = c.weakElec : t.getComponent(HSCore.Model.CWHotWaterComp.Type) ? e = c.hotWater : t.getComponent(HSCore.Model.CWColdWaterComp.Type)  &&  (e = c.coldWater)),
    {

        color: e
    }
}
updateMatrix() {

    if (!this.entity.nodes.length) {

        const e = HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.ConcealedWorkTube);
        HSCore.Logger.logger(e).error("fgi error")
    }
this.hasArcTube ? this._matrixLocal = new THREE.Matrix4 : this._matrixLocal = l.TubeMeshCreator.instance.getTransform(this.getData(), this.getTubeMeshType()),
a.TransUtil.convertMatrixUnit(this._matrixLocal, void 0),
this.positionDirty = !1
}
getTubeMeshType() {

    var e;
    if (2   == =  this.entity.nodes.length) return l.TubeMeshTypeEnum.straight;
    const t = this.getDirsWithWeight();
    if (this.entity.tree) {

        const o = (null   == =  (e = this.entity.startNode)  ||  void 0   == =  e ? void 0 : e.worldPos)  ||  new n.Vector3;
        if (2  ! ==   t.length) return l.TubeMeshTypeEnum.other;
        const i = t[0].subtracted(o),
        r = t[1].subtracted(o);
        if (n.MathUtil.isNearlyEqual(i.dot(r), 0)) {

            if (this.entity.tree.getComponent(s.Model.CWStrongElecComp.Type)  ||  this.entity.tree.getComponent(s.Model.CWWeakElecComp.Type)) return l.TubeMeshTypeEnum.elecVertical;
            if (this.entity.tree.getComponent(s.Model.CWHotWaterComp.Type)  ||  this.entity.tree.getComponent(s.Model.CWColdWaterComp.Type)) return l.TubeMeshTypeEnum.waterVertical
        }
}
return l.TubeMeshTypeEnum.other
}
getData() {

    var e;
    const t = this.getTubeMeshType(),
    o = this.entity.diameter;
    if (t   == =  l.TubeMeshTypeEnum.straight) {

        const e = this.entity.route[0];
        return {

            dia: o,
            sidePoints: [e.getOrigin(),
                e.getEndPt()]
        }
}
return {

    nodePos: (null   == =  (e = this.entity.startNode)  ||  void 0   == =  e ? void 0 : e.position)  ||  new n.Vector3,
    dia: o,
    sidePoints: this.getDirsWithWeight()
}
}
isValid() {

    const e = this.entity;
    return !!e  &&  !e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden | HSCore.Model.EntityFlagEnum.removed)
}
getDirsWithWeight() {

    const e = [];
    if (1  ! ==   this.entity.nodeIds.length) return e;
    const t = this.entity.startNode,
    o = t.worldPos,
    i = t.getParentNode(),
    n = i  &&  i.worldPos.subtracted(o);
    n  &&  e.push(n),
    t.getChildNodes().forEach((t => {

        const i = t.worldPos.subtracted(o);
        e.push(i)
    }));
let r = this.getTubeContentR();
return e.forEach((e => {

    const t = e.getLength() / 2;
    r > t  &&  (r = t)
})),
e.map((e => o.added(e.normalize().multiply(r))))
}
getTubeContentR() {

    return this.entity.tree ? this.entity.tree.getComponent(s.Model.CWStrongElecComp.Type)  ||  this.entity.tree.getComponent(s.Model.CWWeakElecComp.Type) ? l.elecPathR : l.waterPathR : l.elecPathR
}
needInstance(e, t) {

    const o = [l.TubeMeshTypeEnum.straight,
        l.TubeMeshTypeEnum.elecVertical,
        l.TubeMeshTypeEnum.waterVertical];
    return (e  ! ==   l.TubeMeshTypeEnum.straight  ||  !t)  &&  o.includes(e)
}
getMeshKey(e, t, o, i) {

    const n = this.getTubeMaterial().color,
    r = "tube";
    return this.needInstance(t, i) ? t   == =  l.TubeMeshTypeEnum.elecVertical ? `${
        r
    }${
    t
}${
n
}${
o
}` : `${
r
}${
t
}${
n
}` : `${
e.ID
}${
HSCore.Util.Math.random(13)
}`
}
}
t.ConcealedWorkTube = d
}
