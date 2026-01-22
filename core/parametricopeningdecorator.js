/**
 * Module: ParametricOpeningDecorator
 * Original ID: 97312
 * Exports: ParametricOpeningDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricOpeningDecorator = void 0;
const i = o(55256),
n = o(67171),
r = o(20198),
a = o(59145),
s = o(7325),
l = o(82625),
c = o(24567),
d = o(47264),
h = o(14269),
u = o(56405),
g = o(40747),
p = o(62786);
class f {

    constructor(e) {

        this._entity = e
    }
dump() {

    var e,
    t,
    o,
    i;
    const n = this._entity,
    r = n.getBottomFaces()[0],
    a = n instanceof u.ParametricDoor,
    s = {

        seekId: n.seekId,
        storeProperty: n.storeProperty,
        children: this.getChildren(n),
        openingType: HSConstants.Constants.ParametricOpeningType,
        metaInfoDump: this.dumpMetaInfo(n.metaInfo)
    };
return r  &&  (s.doorStone = {

    enable: !!a  &&  n.isDoorStoneMaterialEnabled(),
    materialSeekId: a ? null   == =  (e = r.material)  ||  void 0   == =  e ? void 0 : e.seekId : void 0,
    mixPave: a ? null   == =  (i = null   == =  (o = null   == =  (t = r.material)  ||  void 0   == =  t ? void 0 : t.mixpaint)  ||  void 0   == =  o ? void 0 : o.mixPave)  ||  void 0   == =  i ? void 0 : i.dump() : void 0
}),
s
}
dumpMetaInfo(e) {

    var t,
    o,
    i;
    const n = {

        dependentMetaDateIds: [],
        subpartMetaDateIds: [],
        subpartInfos: []
    };
return null   == =  (t = null  ==  e ? void 0 : e.dependentMetaDates)  ||  void 0   == =  t  ||  t.forEach((e => {

    e  &&  n.dependentMetaDateIds.push(null  ==  e ? void 0 : e.seekId)
})),
null   == =  (o = null  ==  e ? void 0 : e.subpartMetaDates)  ||  void 0   == =  o  ||  o.forEach((e => {

    n.subpartMetaDateIds.push(null  ==  e ? void 0 : e.seekId)
})),
null   == =  (i = null  ==  e ? void 0 : e.subpartInfos)  ||  void 0   == =  i  ||  i.forEach(((e, t) => {

    var o;
    null   == =  (o = n.subpartInfos)  ||  void 0   == =  o  ||  o.push([t, this.dumpMetaInfo(e)])
})),
n
}
getChildren(e) {

    const t = [];
    return Object.values(e.children).forEach((e => {

        e instanceof s.ParametricOpening  &&  t.push({

            eid: e.eId,
            seekid: e.seekId,
            storeProperty: e.storeProperty,
            children: this.getChildren(e),
            metaInfoDump: this.dumpMetaInfo(e.metaInfo)
        })
})),
t
}
static create(e, t, o) {

    if (!e) return;
    let n;
    if (n = HSCore.Util.Content.isParametricDoor(e) ? c.Entity.getClass(HSConstants.ModelClass.ParametricDoor) : c.Entity.getClass(HSConstants.ModelClass.ParametricOpening), n) {

        const r = new n;
        if (r.initByMeta(e), t  &&  t instanceof l.Face  &&  !(t instanceof d.Floor  ||  t instanceof h.Ceiling)) {

            const e = t.faceInfo.curve;
            if (e) {

                const t = e.getStartPt(),
                o = e.getEndPt(),
                i = -(0, a.getAngleHorizontaleCCW)(t, o),
                n = e => ((e %= 360) > 180 ? e  -=  360 : e < -180  &&  (e  +=  360), e);
                r.ZRotation = n(i)
            }
    }
const s = o.jointCurve,
c = {

    width: o.width,
    length: o.length,
    wall: o
};
return o.jointCurve instanceof i.Arc2d  &&  (c.chordHeight = this.getArcWallChordHeight(o), c.length = s.getStartPt().distanceTo(s.getEndPt())),
r.setEdgeList([c]),
r
}
}
static getArcWallChordHeight(e) {

    const t = e.jointCurve,
    o = t,
    n = new i.Line2d(o.getStartPt(), o.getEndPt()),
    r = o.getMidPt();
    if (e.roomInfos.length > 0) {

        const o = Object.values(e.leftFaces).some((e => e.roomInfos.length > 0)),
        a = Object.values(e.rightFaces).some((e => e.roomInfos.length > 0));
        if (o  &&  !a) return t.isCCW() ? i.MathAlg.Distance.pointToCurve2d(r, n) : -i.MathAlg.Distance.pointToCurve2d(r, n);
        if (!o  &&  a) return t.isCCW() ? -i.MathAlg.Distance.pointToCurve2d(r, n) : i.MathAlg.Distance.pointToCurve2d(r, n)
    }
return i.MathAlg.Distance.pointToCurve2d(r, n)
}
loadOther(e, t = !1) {

    const o = this._entity;
    let i,
    n;
    t  &&  (i = this._entity.storeProperty.get(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth), n = this._entity.storeProperty.get(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowHeight)),
    f.loadChildren(o, e),
    o.initByMeta(o.metadata),
    o.storeProperty = new Map(e.storeProperty),
    t  &&  (i  &&  o.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth, i), n  &&  o.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowHeight, n)),
    f.loadMetaInfo(o, e),
    o.buildOpening(o.metadata, o.metaInfo)
}
loadDoorStone(e) {

    if (e  &&  this._entity instanceof u.ParametricDoor) {

        this._entity.setDoorStoneMaterialStatus(e.enable);
        const t = e.materialSeekId;
        if (t) {

            const o = n.MetaManager.instance().getBuildingProductMeta(t),
            i = g.Material.create(o);
            this._entity.bottomFaceMaterial = i;
            const a = this._entity.getBottomFaces()[0];
            if (a  &&  p.PaintsUtil.updateFaceMixpaint(a), e.mixPave) {

                const t = r.MixPave.load(e.mixPave);
                this._entity.bottomFaceMaterial.mixpaint  &&  (this._entity.bottomFaceMaterial.mixpaint.mixPave = t)
            }
    }
const o = this._entity.getDoorStoneFace();
if (o) {

    p.PaintsUtil.updateFaceMixpaint(o),
    o.dirtyMaterial();
    const e = new Set;
    this._entity.getRefreshFloors().forEach((t => e.add(t))),
    e.forEach((e => e.dirtyGeometry()))
}
}
}
static loadChildren(e, t) {

    t.children.forEach((o => {

        const i = n.MetaManager.instance().getBuildingProductMeta(o.seekid);
        if (i) {

            const n = s.ParametricOpening.create(i);
            n  &&  (o.children.forEach((e => {

                this.loadChildren(n, e)
            })), e.addChild(n), n.eId = o.eid, n.storeProperty = new Map(o.storeProperty), this.loadMetaInfo(n, t), n.buildOpening(i, n.metaInfo))
    }
}))
}
static loadMetaInfo(e, t) {

    const o = function (e) {

        var t,
        i,
        r;
        const a = {

            dependentMetaDates: [],
            subpartMetaDates: [],
            subpartInfos: new Map
        };
    return a.dependentMetaDates = null   == =  (t = null  ==  e ? void 0 : e.dependentMetaDateIds)  ||  void 0   == =  t ? void 0 : t.map((e => {

        if (e) return n.MetaManager.instance().getBuildingProductMeta(e)
    })),
a.subpartMetaDates = null   == =  (i = null  ==  e ? void 0 : e.subpartMetaDateIds)  ||  void 0   == =  i ? void 0 : i.map((e => {

    if (e) return n.MetaManager.instance().getBuildingProductMeta(e)
})),
null   == =  (r = null  ==  e ? void 0 : e.subpartInfos)  ||  void 0   == =  r  ||  r.forEach((e => {

    a.subpartInfos.set(e[0], o(e[1]))
})),
a
};
t.metaInfoDump  &&  (e.metaInfo = o(t.metaInfoDump))
}
static getAllSeekIds(e) {

    const {

        doorStone: t
    } = e,
o = [];
o.push(e.seekId),
t  &&  t.materialSeekId  &&  o.push(t.materialSeekId);
const i = function (e) {

    var t;
    null  ==  e  ||  e.dependentMetaDateIds.forEach((e => {

        e  &&  !o.includes(e)  &&  o.push(e)
    })),
null  ==  e  ||  e.subpartMetaDateIds.forEach((e => {

    e  &&  !o.includes(e)  &&  o.push(e)
})),
null   == =  (t = null  ==  e ? void 0 : e.subpartInfos)  ||  void 0   == =  t  ||  t.forEach((e => {

    i(e[1])
}))
};
return i(e.metaInfoDump),
o
}
}
t.ParametricOpeningDecorator = f
}
