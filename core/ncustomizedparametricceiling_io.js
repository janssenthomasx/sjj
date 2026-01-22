/**
 * Module: NCustomizedParametricCeiling_IO
 * Original ID: 73961
 * Exports: IPropertyPanelData, IInputData, EN_PROPERTY_PANEL_ITEM_TYPE, NCustomizedParametricCeiling, NCustomizedParametricCeiling_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IPropertyPanelData = t.IInputData = t.EN_PROPERTY_PANEL_ITEM_TYPE = t.NCustomizedParametricCeiling = t.NCustomizedParametricCeiling_IO = void 0;
const i = o(24567),
n = o(28394);
Object.defineProperty(t, "EN_PROPERTY_PANEL_ITEM_TYPE", {

    enumerable: !0,
    get: function () {

        return n.EN_PROPERTY_PANEL_ITEM_TYPE
    }
}),
Object.defineProperty(t, "IInputData", {

    enumerable: !0,
    get: function () {

        return n.IInputData
    }
}),
Object.defineProperty(t, "IPropertyPanelData", {

    enumerable: !0,
    get: function () {

        return n.IPropertyPanelData
    }
});
const r = o(43297),
a = o(34927),
s = o(96415),
l = o(55256),
c = o(78283),
d = o(97771),
h = o(41861);
n.CeilingSDK.onParamsChangedCallback = (e, t, o, i) => {

    const n = HSCore.Doc.getDocManager().activeDocument.entityList[t];
    return !!n  &&  ((null  ==  i ? void 0 : i.resetMoldingIds)  &&  n.clearSweeperCachesByEids(null  ==  i ? void 0 : i.resetMoldingIds), n.constructBrep(o), n.dirtyChildModels(!0), !0)
};
class u extends c.NCustomizedParametricModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    return super.dump(e, t, o, i)
}
load(e, t, o = {
}) {

super.load(e, t, o)
}
}
t.NCustomizedParametricCeiling_IO = u;
class g extends c.NCustomizedParametricModel {

    constructor(e = "", t) {

        super(e, t),
        this.parameters = {
        },
    this.selfHostLightSlots = [],
    this.selfHostMoldings = []
}
getParameters() {

    const e = Object.create(null);
    for (const [t, o] of this.properties) e[t] = o;
    e.parametricCeilingType = this.parameters.parametricCeilingType,
    e.isRectMainPart = !!["CascadeCeiling",
        "PlaneCeiling"].includes(this.parameters.parametricCeilingType),
    e.minSizeLimited = !0;
    const t = this.getAllParametricSelfMoldings();
    e.moldings = [];
    for (const o of t) e.moldings.push({

        seekId: o.parameters.seekId,
        uniqueKey: o.moldingId.split("-")[1]
    });
return e
}
initByParameters(e, t) {

    const o = t.getCentroidPoint();
    this.x = o.x / 1e3,
    this.y = o.y / 1e3;
    const i = this.getParentRoom();
    i  &&  (this.z = i.ceilingHeight3d),
    this.initCeilingDocument(t),
    this.constructBrep(e)
}
initByMeta(e, t = void 0, o = !1) {

    super.initByMeta(e, t, o),
    e.userFreeData.parametricMeta  ||  (e.userFreeData.parametricMeta = JSON.stringify(e.userFreeData));
    const i = e.userFreeData.parametricMeta;
    this.metadata.parametricMeta = i,
    this.parameters.parametricCeilingType = JSON.parse(i).parametricCeilingType,
    o  &&  this.initCeiling(void 0, o)
}
getRoomLoop(e) {

    let t = l.Loop.createByRectangle(new l.Vector2(0, 0), new l.Vector2(this.metadata.XLength, this.metadata.YLength)).scale(1e3);
    if (e)
    if (e instanceof HSCore.Model.Face2d) {

        const o = e.outerLoop.curves;
        let i = [];
        for (const e of o)
        if (e instanceof r.Line2d) {

            const t = new l.Vector2(e.start),
            o = new l.Vector2(e.end),
            n = new l.Line2d(t, o).clone().scale(1e3);
            i.push(n)
        } else if (e instanceof a.CircleArc2d) {

        const t = new l.Vector2(e.center),
        o = new l.Vector2(e.start),
        n = new l.Vector2(e.end),
        r = l.Arc2d.makeArcByStartEndPoints(t, o, n, !e.clockwise).clone().scale(1e3);
        i.push(r)
    } else if (e instanceof s.Circle2d) {

    const t = new l.Vector2(e.center),
    o = e.radius,
    n = l.Arc2d.makeArcByStartEndAngles(t, o, 0, 2 * Math.PI, !0).clone().scale(1e3);
    i.push(n)
} else h.Logger.console.assert(!1, "unknown type!");
i = this.resortCurves(i),
t = new l.Loop(i),
this.judgeClockWise(i)  &&  t.reverse();
const n = e.parent.parent.getSketchTransformMatrix(),
c = (new l.Matrix4).fromArray(e.parent.parent.getLocalToWorldMatrix().toArray()),
d = new l.Plane(n.getBasicVec(3), n.getBasicVec(0), n.getBasicVec(1)),
u = t.getAllCurves().map((e => d.getCurve3d(e).transform(c))),
g = l.Plane.XOY(),
p = u.map((e => g.getCurve2d(e)));
t = new l.Loop(p)
} else {

const o = e.map((e => ({

    x: 1e3 * e.x,
    y: 1e3 * e.y
})));
t = new l.Loop(o),
this.judgeClockWise(t.getAllCurves())  &&  t.reverse()
}
return t
}
initCeiling(e, t) {

    const o = this.getRoomLoop(e);
    o.isValid() ? this.initCeilingDocument(o, t) : h.Logger.console.assert(!1, "room loop is not valid!")
}
initModelDocument(e, t, o = !1) {

    const i = e.roomLoop;
    this.initCeilingDocument(i, t, o)
}
initCeilingDocument(e, t, o) {

    const i = this.getParentRoom();
    let r = 0;
    i ? r = 1e3 * i.ceilingHeight3d : this.parameters.roomHeight  &&  (r = this.parameters.roomHeight);
    const a = n.CeilingSDK.openDocument(JSON.stringify(JSON.parse(this.metadata.parametricMeta)), this.id, e, r, .001, this.parameters.rotation ? this.parameters.rotation : 0);
    a ? (this.parameters.uuid = a, this.parameters.roomLoop = e, this.parameters.roomHeight = r, this.constructBrep(void 0, t, o), this.dirtyChildModels(!0)) : h.Logger.console.assert(!1, "CeilingSDK.openDocument failed!")
}
generatePropertyPanelDatas(e) {

    const t = this.map2record(e),
    o = n.CeilingSDK.getCeilingData(this.parameters.uuid, this.id, t);
    return null  ==  o ? void 0 : o.propertyPanelData
}
setRotation(e) {

    this.parameters = {

        uuid: this.parameters.uuid,
        roomLoop: this.parameters.roomLoop,
        roomHeight: this.parameters.roomHeight,
        propertytree: this.parameters.propertytree,
        rotation: e,
        parametricCeilingType: this.parameters.parametricCeilingType
    },
this.parameters.roomLoop ? this.initCeilingDocument(this.parameters.roomLoop, !1) : h.Logger.console.assert(!1, "参数化吊顶区域数据缺失!")
}
getModelData(e) {

    const t = n.CeilingSDK.getCeilingData(this.parameters.uuid, this.id, e);
    return this.dirtyGeometry(),
    this.dirty(),
    t
}
updatePositionFromMeta(e, t = !1) {

    t  ||  (this.x = e.position.x, this.y = e.position.y, this.z = e.position.z - 8e-4, this.XScale = 1, this.YScale = 1, this.ZScale = 1, this.rotation = 0)
}
isBottomFace(e) {

    if (e.getSurface().isPlane()) {

        const t = e.getCenterNorm(),
        o = l.Vector3.Z().reverse();
        if (t.isSameDirection(o)) return !0
    }
return !1
}
getGraphicsOption(e, t = !0) {

    const o = super.getGraphicsOption(e, t);
    return o.isCeiling = !0,
    o
}
getFaceProjectionPlane(e, t) {

    const o = super.getFaceProjectionPlane(e, t);
    return o ? (d.MaterialUtil.isRCP(this, e)  &&  o.xRay.reverse(), o) : o
}
}
t.NCustomizedParametricCeiling = g,
i.Entity.registerClass(HSConstants.ModelClass.NCustomizedParametricCeiling, g)
}
