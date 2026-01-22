/**
 * Module: module_78893
 * Original ID: 78893
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        CircleCeilingTypeEnum: () => a,
        GridCeilingTypeEnum: () => r,
        ParametricCeiling: () => l,
        ParametricCeilingTypeEnum: () => n
    }),
o(48056),
o(60537),
o(26551),
o(23964),
o(61227),
o(4968),
o(2121);
var i = o(41861);
const n = {

    PlaneCeiling: "PlaneCeiling",
    CornerArcCeiling: "CornerArcCeiling",
    CircleCeiling: "CircleCeiling",
    CascadeCeiling: "CascadeCeiling",
    GridCeiling: "GridCeiling",
    CornerRectCeiling: "CornerRectCeiling",
    OrnamentCeiling: "OrnamentCeiling",
    DropDownCeiling: "DropDownCeiling",
    OlderCascadeCeiling: "OlderCascadeCeiling",
    AisleGridCeiling: "AisleGridCeiling",
    EuropeanStyleCeiling: "EuropeanStyleCeiling",
    InnerCircleCeiling: "InnerCircleCeiling",
    SquareCeilingWithCrossBeam: "SquareCeilingWithCrossBeam",
    PitchedRoof: "PitchedRoof",
    PitchedRoofWithCrossBeam: "PitchedRoofWithCrossBeam",
    HerringboneCeiling: "HerringboneCeiling",
    HerringboneCeilingWithCrossBeam: "HerringboneCeilingWithCrossBeam"
},
r = {

    FixedGridNum: "FixedGridNum",
    AutoFitGrid: "AutoFitGrid"
},
a = {

    AutoFitCircle: "AutoFitCircle",
    AutoFitEllipse: "AutoFitEllipse",
    FixedBoardCircle: "FixedBoardCircle",
    FixedBoardEllipse: "FixedBoardEllipse"
},
s = "inner_circle_ceiling";
class l {

    constructor(e, t) {

        this._roomPolygon = e,
        this._mainPartPolygon = void 0,
        this._roomPathBound = void 0,
        this._mainPartPathBound = void 0,
        this._ceilingParameters = t,
        this._calculateCeilingPolygons()
    }
createWebCADDocument(e) {

    let t;
    if (!this._ceilingParameters) return t;
    switch (this._ceilingParameters.parametricCeilingType) {

        case n.PlaneCeiling:
        t = this._createPlaneCeiling();
        break;
        case n.CornerArcCeiling:
        t = this._createCornerArcCeiling();
        break;
        case n.CircleCeiling:
        t = this._createCircleCeiling();
        break;
        case n.CascadeCeiling:
        t = this._createCascadeCeiling();
        break;
        case n.GridCeiling:
        t = this._createGridCeiling();
        break;
        case n.CornerRectCeiling:
        t = this._createCornerRectCeiling();
        break;
        case n.OrnamentCeiling:
        t = this._createOrnamentCeiling();
        break;
        case n.DropDownCeiling:
        t = this._createDropDownCeiling();
        break;
        case n.OlderCascadeCeiling:
        t = this._createOldCascadeCeiling();
        break;
        case n.AisleGridCeiling:
        t = this._createAisleGridCeiling();
        break;
        case n.EuropeanStyleCeiling:
        t = this._createEuropeanStyleCeiling();
        break;
        case n.InnerCircleCeiling:
        t = this._createInnerCircleCeiling();
        break;
        case n.SquareCeilingWithCrossBeam:
        t = this._createSquareCeilingWithCrossBeam();
        break;
        case n.PitchedRoof:
        t = this._createPitchedRoof();
        break;
        case n.PitchedRoofWithCrossBeam:
        t = this._createPitchedRoof(!0);
        break;
        case n.HerringboneCeiling:
        t = this.createHerringboneCeiling();
        break;
        case n.HerringboneCeilingWithCrossBeam:
        t = this.createHerringboneCeiling(!0);
        break;
        default:
        i.Logger.console.assert(!1, "create parametric ceiling failed! ceiling type not support yet.")
    }
return t = WebCADModelAPI.setCurrentMaterialAsDefault(t),
t
}
createMold() {

    const e = this.createWebCADDocument(),
    t = this._ceilingParameters,
    o = t.autoFillGap ? this._roomPathBound : this._mainPartPathBound,
    i = t.autoFillGap ? this._roomPolygon : this._mainPartPolygon;
    return {

        modelingData: {

            webCADDocument: e,
            unit: "m",
            XLength: o.XSize,
            YLength: o.YSize,
            ZLength: t.ceilingHeight,
            sizeRangeType: "middle"
        },
    position: {

        x: o.center.x,
        y: o.center.y,
        z: 0
    },
outline: i,
hostPolygon: this._roomPolygon
}
}
_getMainPartPolygon() {

    const e = this._ceilingParameters;
    if (e.parametricCeilingType   == =  n.CascadeCeiling) {

        const t = .175,
        o = this._getCascadeCeilingPendentWidth(e) + t;
        this._mainPartPolygon = HSCore.Util.CustomizedModel.findMaxAreaLoop(this._roomPolygon, e.minSizeLimited, e.isRectMainPart, o)
    } else this._mainPartPolygon = HSCore.Util.CustomizedModel.findMaxAreaLoop(this._roomPolygon, e.minSizeLimited, e.isRectMainPart);
return this._mainPartPolygon
}
_calculateCeilingPolygons() {

    return this._roomPolygon  &&  (this._roomPathBound = GeLib.PolygonUtils.getPolygonBoundingBox(this._roomPolygon)),
    this._getMainPartPolygon(),
    this._mainPartPolygon  &&  (this._mainPartPathBound = GeLib.PolygonUtils.getPolygonBoundingBox(this._mainPartPolygon)),
    this._roomPolygon
}
_getGapPolygons() {

    const e = {

        operation: HSCore.Util.Collision.ClipType.diff
    };
return HSCore.Util.Collision.ClipPolygon([this._roomPolygon], [this._mainPartPolygon], e)
}
_createOldCascadeCeiling() {

    const e = this._roomPolygon;
    if (e.length < 3) return;
    const t = this._roomPathBound.center,
    o = this._ceilingParameters,
    i = o.profile,
    n = o.profileWidth,
    r = o.profileHeight,
    a = GeLib.PolygonUtils.getPolygonBoundingBox(i),
    s = n / a.XSize,
    l = r / a.YSize,
    c = e.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, r))),
    d = {

        xRay: (new THREE.Vector3).subVectors(c[1], c[0]),
        plane: GeLib.PolygonUtils.getPlaneFromPolygon(c),
        paths: [c],
        customData: {

            userDefinedId: "older_cascade_ceiling_sweep1"
        }
},
h = (new THREE.Vector3).addVectors(c[1], c[0]).multiplyScalar(.5),
u = d.plane.normal.clone().normalize(),
g = new THREE.Ray(new THREE.Vector3, u),
p = c[1].clone().sub(c[0]).normalize(),
f = u.clone().cross(p),
m = new THREE.Ray(new THREE.Vector3, f),
y = i.map((e => m.at(e.x * s).clone().add(g.at(e.y * l)).add(h))),
_ = {

    xRay: (new THREE.Vector3).subVectors(y[1], y[0]),
    plane: GeLib.PolygonUtils.getPlaneFromPolygon(y),
    paths: [y],
    customData: {
    }
};
GeLib.VectorUtils.isNormalOpposite(d.plane.normal, new THREE.Vector3(0, 0, -1))  &&  (d.plane.normal = new THREE.Vector3(0, 0, -1), d.plane.constant = -d.plane.constant);
let C = {

    isDuringFastComputation: o.fastComputing  ||  !1,
    docId: "older_cascade_ceiling_document"
};
C = WebCADModelAPI.sweepProfileByPath(C, _, d);
const S = (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, -1), new THREE.Vector3(h.x, h.y, 0));
C = WebCADModelAPI.setSnappingPlanesByPlane(C, S);
const P = o.lightBands;
if (P) {

    const e = c.slice(0);
    HSCore.Util.Math.isSamePoint3(e[0], e[e.length - 1])  ||  e.push(e[0]),
    P.forEach((function (t) {

        const o = WebCADModelAPI.getSweepPointsByPath(C, y[t], e);
        o.push(o[0]), C = WebCADModelAPI.addLightBand(C, o)
    }))
}
return C
}
_addPlaneCeiling(e, t, o, i, n) {

    let r = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : void 0,
    a = !(arguments.length > 6  &&  void 0  ! ==   arguments[6])  ||  arguments[6],
    s = arguments.length > 6  &&  void 0  ! ==   arguments[6] ? arguments[6] : void 0;
    const l = e.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, o)));
    s = s  &&  s.map((e => e.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, o)))));
    let c = GeLib.PolygonUtils.getPlaneFromPolygon(l);
    c.normal.dot(new THREE.Vector3(0, 0, -1)) < 0  &&  a  &&  (c = GeLib.PolygonUtils.getPlaneFromPolygon(l.reverse()));
    const d = {

        smoothDatas: s,
        paths: [l],
        plane: c,
        xRay: c.xRay,
        targetNormal: c.normal,
        customData: {

            userDefinedId: r
        }
};
return WebCADModelAPI.extrudePath(n, d, i, a)
}
isRoomPolygonValid() {

    let e = !0;
    return (!this._roomPolygon  ||  this._roomPolygon.length < 3  ||  !this._mainPartPolygon  ||  this._mainPartPolygon.length < 3)  &&  (e = !1),
    e
}
_createPlaneCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center,
    o = e.autoFillGap ? this._roomPolygon : this._mainPartPolygon;
    let i = {

        isDuringFastComputation: e.fastComputing  ||  !1,
        docId: "plane_ceiling_document"
    };
if (i = this._addPlaneCeiling(o, t, 0, e.ceilingHeight, i, "top_plane1", !1), e.addMolding  &&  !e.fastComputing) {

    const n = "molding1",
    r = {

        data: e.moldingProfileData,
        materialData: e.moldingProfileData.materialData,
        normalTexture: e.moldingProfileData.normalTexture,
        considerYRayNegate: !0,
        flipHorizontal: !1
    },
a = !0,
s = o.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, 0))).slice();
s.push(s[0]),
i = WebCADModelAPI.addMolding(i, s, s, r, !1, !1, a, n)
}
return i
}
_calculateCascadeProfile(e) {

    let t = [];
    const o = 100 * e.w1,
    i = 100 * e.h1,
    n = 100 * e.w2,
    r = 100 * e.h2,
    a = 100 * e.w3,
    s = 100 * e.h3;
    switch (e.profileType) {

        case 1:
        t = [{

                x: o,
                y: 0
            },
        {

            x: 0,
            y: 0
        },
    {

        x: 0,
        y: -i
    },
{

    x: o,
    y: -i
}];
break;
case 2:
t = [{

        x: o + n,
        y: 0
    },
{

    x: 0,
    y: 0
},
{

    x: 0,
    y: -(i + r)
},
{

    x: o,
    y: -(i + r)
},
{

    x: o,
    y: -r
},
{

    x: o + n,
    y: -r
}];
break;
case 3:
t = [{

        x: o + n + a,
        y: 0
    },
{

    x: 0,
    y: 0
},
{

    x: 0,
    y: -(i + r + s)
},
{

    x: o,
    y: -(i + r + s)
},
{

    x: o,
    y: -(r + s)
},
{

    x: o + n,
    y: -(r + s)
},
{

    x: o + n,
    y: -s
},
{

    x: o + n + a,
    y: -s
}]
}
return t
}
_getCascadeCeilingPendentHeight(e) {

    let t = 0;
    switch (e.profileType) {

        case 1:
        t = e.h1;
        break;
        case 2:
        t = e.h1 + e.h2;
        break;
        case 3:
        t = e.h1 + e.h2 + e.h3
    }
return t
}
_getCascadeCeilingPendentWidth(e) {

    let t = 0;
    switch (e.profileType) {

        case 1:
        t = e.w1;
        break;
        case 2:
        t = e.w1 + e.w2;
        break;
        case 3:
        t = e.w1 + e.w2 + e.w3
    }
return t
}
_createCascadeCeiling() {

    if (!this.isRoomPolygonValid()) return;
    const e = this._ceilingParameters,
    t = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center,
    o = e.autoFillGap ? this._roomPolygon : this._mainPartPolygon,
    i = this._calculateCascadeProfile(e),
    n = this._getCascadeCeilingPendentWidth(e),
    r = this._getCascadeCeilingPendentHeight(e);
    let a = {

        isDuringFastComputation: e.fastComputing  ||  !1,
        docId: "cascade_ceiling_document"
    };
{

    const e = 5e-4,
    i = r - e,
    s = n,
    l = HSCore.Util.Collision.OffsetPolygon([o], -s)[0];
    a = this._addPlaneCeiling(l, t, i, e, a, "top_plane1")
}
const s = GeLib.PolygonUtils.getPolygonBoundingBox(i),
l = n / s.XSize,
c = r / s.YSize,
d = this._mainPartPolygon.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, r))),
h = {

    xRay: (new THREE.Vector3).subVectors(d[1], d[0]),
    plane: GeLib.PolygonUtils.getPlaneFromPolygon(d),
    paths: [d],
    customData: {

        userDefinedId: "sweep1"
    }
},
u = (new THREE.Vector3).addVectors(d[1], d[0]).multiplyScalar(.5),
g = h.plane.normal.clone().normalize(),
p = new THREE.Ray(new THREE.Vector3, g),
f = d[1].clone().sub(d[0]).normalize(),
m = g.clone().cross(f),
y = new THREE.Ray(new THREE.Vector3, m),
_ = i.map((e => y.at(e.x * l).clone().add(p.at(e.y * c)).add(u))),
C = {

    xRay: (new THREE.Vector3).subVectors(_[1], _[0]),
    plane: GeLib.PolygonUtils.getPlaneFromPolygon(_),
    paths: [_],
    customData: {
    }
};
if (GeLib.VectorUtils.isNormalOpposite(h.plane.normal, new THREE.Vector3(0, 0, -1))  &&  (h.plane.normal = new THREE.Vector3(0, 0, -1), h.plane.constant = -h.plane.constant), a = WebCADModelAPI.sweepProfileByPath(a, C, h), e.addInnerMolding) {

    const o = "molding_inner1",
    i = this._getCascadeCeilingPendentHeight(e),
    n = this._getCascadeCeilingPendentWidth(e),
    r = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -n)[0],
    s = {

        data: e.innerProfileData,
        materialData: e.innerProfileData.materialData,
        normalTexture: e.innerProfileData.normalTexture,
        considerYRayNegate: !0,
        flipHorizontal: !1
    },
l = r.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, i)));
if (l.push(l[0]), !e.fastComputing) {

    const e = !0,
    t = l;
    a = WebCADModelAPI.addMolding(a, t, t, s, !0, !1, e, o)
}
}
if (e.profileType > 0  &&  (e.addLightSlot  ||  e.addMolding)) {

    const o = "molding1",
    i = {

        lightSlotId: "lightslot1",
        slotMoldingId: o
    },
n = 0,
r = e.w1,
s = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -r)[0],
l = {

    data: e.level1ProfileData,
    materialData: e.level1ProfileData.materialData,
    normalTexture: e.level1ProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
l.data.offsetX = 100 * l.data.profileSizeY;
const c = s.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, n)));
if (c.push(c[0]), e.addLightSlot  &&  !e.fastComputing) {

    const t = e.addMolding ? l : void 0;
    a = WebCADModelAPI.createLightSlot(a, c, void 0, t, i)
}
if (e.addMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = !0,
    t = c;
    a = WebCADModelAPI.addMolding(a, t, t, l, !0, !1, e, o)
}
}
if (e.profileType > 1  &&  (e.addLightSlotLevel2  ||  e.addMoldingLevel2)) {

    const o = "molding2",
    i = {

        lightSlotId: "lightslot2",
        slotMoldingId: o
    },
n = e.h1,
r = e.w1 + e.w2,
s = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -r)[0],
l = {

    data: e.level2ProfileData,
    materialData: e.level2ProfileData.materialData,
    normalTexture: e.level2ProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
l.data.offsetX = 100 * l.data.profileSizeY;
const c = s.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, n)));
if (c.push(c[0]), e.addLightSlotLevel2  &&  !e.fastComputing) {

    const t = e.addMoldingLevel2 ? l : void 0;
    a = WebCADModelAPI.createLightSlot(a, c, void 0, t, i)
}
if (e.addMoldingLevel2  &&  !e.addLightSlotLevel2  &&  !e.fastComputing) {

    const e = !0,
    t = c;
    a = WebCADModelAPI.addMolding(a, t, t, l, !0, !1, e, o)
}
}
if (e.profileType > 2  &&  (e.addLightSlotLevel3  ||  e.addMoldingLevel3)) {

    const o = "molding3",
    i = {

        lightSlotId: "lightslot3",
        slotMoldingId: o
    },
n = e.h1 + e.h2,
r = e.w1 + e.w2 + e.w3,
s = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -r)[0];
e.level3ProfileData.offsetX = e.level3ProfileData.profileSizeX;
const l = {

    data: e.level3ProfileData,
    materialData: e.level3ProfileData.materialData,
    normalTexture: e.level3ProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
l.data.offsetX = 100 * l.data.profileSizeY;
const c = s.map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, n)));
if (c.push(c[0]), e.addLightSlotLevel3  &&  !e.fastComputing) {

    const t = e.addMoldingLevel3 ? l : void 0;
    a = WebCADModelAPI.createLightSlot(a, c, void 0, t, i)
}
if (e.addMoldingLevel3  &&  !e.addLightSlotLevel3  &&  !e.fastComputing) {

    const e = !0,
    t = c;
    a = WebCADModelAPI.addMolding(a, t, t, l, !0, !1, e, o)
}
}
return a
}
_createCornerArcCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = e.ceilingWidth,
    o = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -t);
    if (!o  ||  o.length  <=  0) return;
    const i = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center,
    n = (e.autoFillGap ? this._roomPolygon : this._mainPartPolygon).map((e => new THREE.Vector3(e.x - i.x, e.y - i.y, 0))),
    r = e.ceilingHeight;
    let a = {

        isDuringFastComputation: e.fastComputing  ||  !1,
        docId: "corner_arc_ceiling_document"
    };
const s = GeLib.PolygonUtils.getPlaneFromPolygon(n),
l = s.xRay,
c = o[0];
c.push(c[0]);
const d = c.map((e => new THREE.Vector3(e.x - i.x, e.y - i.y, 0))),
h = e.ceilingOutArcRadius,
u = WebCADModelAPI.filletPath(d, h),
g = u.points;
g.reverse();
const p = {

    paths: [n,
        g],
    smoothDatas: u.smoothDatas,
    plane: s,
    xRay: l,
    targetNormal: s.normal,
    customData: {

        userDefinedId: "extrude1"
    }
};
a = WebCADModelAPI.extrudePath(a, p, r);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    a = this._addPlaneCeiling(u.points, i, o, t, a, "top_plane1", u.smoothDatas)
}
const f = {

    data: e.moldingProfileData,
    materialData: e.moldingProfileData.materialData,
    normalTexture: e.moldingProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
f.data.offsetX = 100 * f.data.profileSizeY;
const m = "molding1",
y = {

    lightSlotId: "lightslot1",
    slotMoldingId: m
};
if (e.addLightSlot  &&  !e.fastComputing) {

    const t = e.addMolding ? f : void 0;
    a = WebCADModelAPI.createLightSlot(a, u.points, u.smoothDatas, t, y)
}
if (e.addMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = !0,
    t = u.points;
    a = WebCADModelAPI.addMolding(a, t, t, f, !0, !1, e, m)
}
return a
}
_createCircleCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = e.autoFillGap ? this._roomPathBound : this._mainPartPathBound,
    o = t.center,
    i = e.autoFillGap ? this._roomPolygon : this._mainPartPolygon,
    n = {

        x: this._mainPartPathBound.center.x - t.center.x,
        y: this._mainPartPathBound.center.y - t.center.y
    },
r = i.map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, 0))),
a = e.ceilingHeight;
let s = .5 * this._mainPartPathBound.XSize - e.ceilingWidth;
s = Math.max(s, .2);
let l = .5 * this._mainPartPathBound.YSize - e.ceilingWidth;
if (l = Math.max(l, .2), e.isStandardCircle) {

    const e = Math.min(s, l);
    s = e,
    l = e
}
const c = new THREE.Vector3(n.x, n.y, 0);
let d;
e.fastComputing  &&  (d = 16);
const h = GeLib.PolygonUtils.getPlaneFromPolygon(r);
h.xRay = new THREE.Vector3(1, 0, 0);
const u = WebCADModelAPI.createCirclePath(c, h, s, l, d),
g = {

    paths: [r,
        u.points],
    smoothDatas: u.smoothDatas,
    plane: h,
    xRay: h.xRay,
    targetNormal: h.normal,
    customData: {

        userDefinedId: "extrude1"
    }
};
let p = {

    isDuringFastComputation: e.fastComputing  ||  !1,
    docId: "circle_ceiling_document"
};
p = WebCADModelAPI.extrudePath(p, g, a);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    p = this._addPlaneCeiling(u.points, i, o, t, p, "top_plane1", u.smoothDatas)
}
const f = {

    data: e.moldingProfileData,
    materialData: e.moldingProfileData.materialData,
    normalTexture: e.moldingProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
f.data.offsetX = 100 * f.data.profileSizeY;
const m = "molding1",
y = {

    lightSlotId: "lightslot1",
    slotMoldingId: m
};
if (e.addLightSlot  &&  !e.fastComputing) {

    const t = e.addMolding ? f : void 0;
    p = WebCADModelAPI.createLightSlot(p, u.points, u.smoothDatas, t, y)
}
if (e.addMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = !0,
    t = u.points.slice();
    p = WebCADModelAPI.addMolding(p, t, t, f, !0, !1, e, m)
}
return p
}
_getGridDetail(e) {

    const t = e.length;
    switch (void 0   == =  e.gridNum ? r.AutoFitGrid : r.FixedGridNum) {

        case r.FixedGridNum:
        if (e.gridNum > 0) {

            const o = 2 * e.outerBoard + (e.gridNum - 1) * e.innerBoard;
            e.gridSize = (t - o) / e.gridNum
        }
    break;
    case r.AutoFitGrid:
    const o = 1.2,
    i = (t + e.innerBoard - 2 * e.outerBoard) / (o + e.innerBoard);
    e.gridNum = Math.max(1, Math.floor(i + .5));
    const n = 2 * e.outerBoard + (e.gridNum - 1) * e.innerBoard;
    e.gridSize = (t - n) / e.gridNum
}
return e
}
_createGridCeiling() {

    let e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center,
    o = (e.autoFillGap ? this._roomPolygon : this._mainPartPolygon).map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, 0))),
    i = e.ceilingHeight,
    n = this._mainPartPathBound,
    r = {

        length: n.XSize,
        outerBoard: e.outerBoard,
        innerBoard: e.innerBoard,
        gridNum: e.gridXNum,
        gridSize: void 0,
        gridType: e.gridType
    };
this._getGridDetail(r),
this._ceilingParameters.gridXNum = r.gridNum;
const a = {

    length: n.YSize,
    outerBoard: e.outerBoard,
    innerBoard: e.innerBoard,
    gridNum: e.gridYNum,
    gridSize: void 0,
    gridType: e.gridType
};
if (this._getGridDetail(a), this._ceilingParameters.gridYNum = a.gridNum, r.gridNum < 1  ||  a.gridNum < 1) return;
e = this._ceilingParameters;
const s = [],
l = [],
c = .5 * r.length,
d = .5 * a.length;
let h = 0,
u = 0,
g = 0,
p = 0;
for (let e = 0; e < a.gridNum; e++) {

    h = a.outerBoard + e * (a.innerBoard + a.gridSize),
    u = h + a.gridSize;
    for (let e = 0; e < r.gridNum; e++) {

        g = r.outerBoard + e * (r.innerBoard + r.gridSize),
        p = g + r.gridSize;
        const t = [{

                x: p,
                y: u
            },
        {

            x: p,
            y: h
        },
    {

        x: g,
        y: h
    },
{

    x: g,
    y: u
},
{

    x: p,
    y: u
}],
o = t.map((e => new THREE.Vector3(e.x - c, e.y - d, 0)));
s.push(o);
const n = t.map((e => new THREE.Vector3(e.x - c, e.y - d, i)));
l.push(n)
}
}
const f = GeLib.PolygonUtils.getPlaneFromPolygon(o),
m = f.xRay,
y = [o];
y.xPushCollection(s);
const _ = {

    paths: y,
    plane: f,
    xRay: m,
    targetNormal: f.normal,
    customData: {

        userDefinedId: "extrude1"
    }
};
let C = {

    isDuringFastComputation: e.fastComputing  ||  !1,
    docId: "grid_ceiling_document"
};
C = WebCADModelAPI.extrudePath(C, _, i);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    l.forEach(((n, r) => {

        const a = "top_plane" + Math.floor(r / e.gridXNum) + "_" + r % e.gridXNum;
        C = this._addPlaneCeiling(n, i, o, t, C, a)
    }))
}
const S = {

    data: e.moldingProfileData,
    materialData: e.moldingProfileData.materialData,
    normalTexture: e.moldingProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !1
};
return e.addMolding  &&  !e.fastComputing  &&  (s.forEach(((t, o) => {

    const i = "bottom_molding" + Math.floor(o / e.gridXNum) + "_" + o % e.gridXNum;
    C = WebCADModelAPI.addMolding(C, t, t, S, !1, !1, !0, i)
})), l.forEach(((t, o) => {

const i = "top_molding" + Math.floor(o / e.gridXNum) + "_" + o % e.gridXNum;
C = WebCADModelAPI.addMolding(C, t, t, S, !0, !1, !0, i)
}))),
C
}
_createCornerRectCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = e.autoFillGap ? this._roomPathBound : this._mainPartPathBound,
    o = t.center,
    i = e.autoFillGap ? this._roomPolygon : this._mainPartPolygon,
    n = this._mainPartPathBound.center.x - t.center.x,
    r = this._mainPartPathBound.center.y - t.center.y,
    a = e.ceilingHeight,
    s = e.cornerRectWidth,
    l = [{

            x: -s,
            y: -s
        },
    {

        x: s,
        y: -s
    },
{

    x: s,
    y: s
},
{

    x: -s,
    y: s
}],
c = .5 * this._mainPartPathBound.XSize - s,
d = .5 * this._mainPartPathBound.YSize - s,
h = [],
u = l.map((e => new THREE.Vector3(e.x + n - c, e.y + r - d, 0)));
h.push(u);
const g = l.map((e => new THREE.Vector3(e.x + n + c, e.y + r - d, 0)));
h.push(g);
const p = l.map((e => new THREE.Vector3(e.x + n - c, e.y + r + d, 0)));
h.push(p);
const f = l.map((e => new THREE.Vector3(e.x + n + c, e.y + +r + d, 0)));
h.push(f);
const m = i.map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, 0))),
y = GeLib.PolygonUtils.getPlaneFromPolygon(m),
_ = y.xRay,
C = this._mainPartPolygon.map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, 0))),
S = {

    operation: HSCore.Util.Collision.ClipType.diff
},
P = HSCore.Util.Collision.ClipPolygon([C], h, S);
if (0   == =  P.length) return;
const E = e.ceilingWidth,
M = HSCore.Util.Collision.OffsetPolygon(P, -E);
if (!M  ||  M.length  <=  0) return;
const v = M[0].map((e => new THREE.Vector3(e.x, e.y, 0)));
v.push(v[0]),
v.reverse();
const b = {

    paths: [m,
        v],
    plane: y,
    xRay: _,
    targetNormal: y.normal,
    customData: {

        userDefinedId: "extrude1"
    }
};
let T = {

    isDuringFastComputation: e.fastComputing  ||  !1,
    docId: "corner_rect_ceiling_document"
};
T = WebCADModelAPI.extrudePath(T, b, a);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    T = this._addPlaneCeiling(v, i, o, t, T, "top_plane1")
}
const x = {

    data: e.flippedMoldingProfileData,
    materialData: e.moldingProfileData.materialData,
    normalTexture: e.moldingProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
x.data.offsetX = 100 * x.data.profileSizeY;
const I = "molding1",
w = {

    lightSlotId: "lightslot1",
    slotMoldingId: I
};
if (e.addLightSlot  &&  !e.fastComputing) {

    const t = e.addMolding ? x : void 0;
    T = WebCADModelAPI.createLightSlot(T, v, void 0, t, w)
}
if (e.addMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = !0,
    t = v;
    T = WebCADModelAPI.addMolding(T, t, t, x, !0, !1, e, I)
}
if (e.addMolding  &&  !e.fastComputing) {

    const t = {

        data: e.moldingProfileData,
        materialData: e.moldingProfileData.materialData,
        normalTexture: e.moldingProfileData.normalTexture,
        considerYRayNegate: !0,
        flipHorizontal: !1
    },
n = "molding_outter1",
r = !0,
a = i.map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, 0)));
a.push(a[0]),
T = WebCADModelAPI.addMolding(T, a, a, t, !1, !1, r, n)
}
return T
}
_createOrnamentPaths(e, t) {

    const o = e.autoFillGap ? this._roomPathBound : this._mainPartPathBound,
    i = o.center;
    let n = e.ceilingWidth + e.innerDistance;
    e.addLightSlot  &&  (n  +=  .15);
    const r = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -n);
    if (0   == =  r.length) return t;
    const a = r[0],
    s = GeLib.PolygonUtils.getPolygonBoundingBox(a),
    l = Math.min(s.XSize, s.YSize),
    c = e.cornerSize;
    if (l < 4.5 * c) return t;
    const d = this._mainPartPathBound.center.x - o.center.x,
    h = this._mainPartPathBound.center.y - o.center.y,
    u = e.ceilingHeight - e.innerCeilingHeight,
    g = [{

            x: -c,
            y: -c
        },
    {

        x: c,
        y: -c
    },
{

    x: c,
    y: c
},
{

    x: -c,
    y: c
}],
p = .5 * s.XSize,
f = .5 * s.YSize,
m = [],
y = g.map((e => new THREE.Vector3(e.x + d - p, e.y + h - f, u)));
m.push(y);
const _ = g.map((e => new THREE.Vector3(e.x + d + p, e.y + h - f, u)));
m.push(_);
const C = g.map((e => new THREE.Vector3(e.x + d - p, e.y + h + f, u)));
m.push(C);
const S = g.map((e => new THREE.Vector3(e.x + d + p, e.y + +h + f, u)));
m.push(S);
const P = a.map((e => new THREE.Vector3(e.x - i.x, e.y - i.y, u))),
E = GeLib.PolygonUtils.getPlaneFromPolygon(P),
M = E.xRay,
v = {

    operation: HSCore.Util.Collision.ClipType.diff
},
b = HSCore.Util.Collision.ClipPolygon([P], m, v);
if (0   == =  b.length) return t;
const T = b[0].map((e => new THREE.Vector3(e.x, e.y, u)));
T.push(T[0]);
const x = HSCore.Util.Collision.OffsetPolygon(b, -.04),
I = .5 * c,
w = .5 * s.XSize - 3 * I,
D = .5 * s.YSize - 3 * I,
H = [{

        x: -I,
        y: -I
    },
{

    x: I,
    y: -I
},
{

    x: I,
    y: I
},
{

    x: -I,
    y: I
}],
O = [],
L = H.map((e => new THREE.Vector3(e.x + d - w, e.y + h - D, u)));
O.push(L);
const F = H.map((e => new THREE.Vector3(e.x + d + w, e.y + h - D, u)));
O.push(F);
const R = H.map((e => new THREE.Vector3(e.x + d - w, e.y + h + D, u)));
O.push(R);
const A = H.map((e => new THREE.Vector3(e.x + d + w, e.y + +h + D, u)));
O.push(A);
const B = HSCore.Util.Collision.ClipPolygon(x, O, v)[0].map((e => new THREE.Vector3(e.x, e.y, u)));
B.push(B[0]);
const U = .035,
k = [{

        x: -.035,
        y: -.035
    },
{

    x: U,
    y: -.035
},
{

    x: U,
    y: U
},
{

    x: -.035,
    y: U
},
{

    x: -.035,
    y: -.035
}],
W = [],
j = k.map((e => new THREE.Vector3(e.x + d - w, e.y + h - D, u)));
W.push(j);
const z = k.map((e => new THREE.Vector3(e.x + d + w, e.y + h - D, u)));
W.push(z);
const N = k.map((e => new THREE.Vector3(e.x + d - w, e.y + h + D, u)));
W.push(N);
const V = k.map((e => new THREE.Vector3(e.x + d + w, e.y + +h + D, u)));
W.push(V);
const G = [T,
    B];
G.xPushCollection(W);
const Y = {

    paths: G,
    plane: E,
    xRay: M,
    targetNormal: E.normal,
    customData: {

        userDefinedId: "path_extrude1"
    }
};
return WebCADModelAPI.extrudePath(t, Y, e.innerCeilingHeight)
}
_createOrnamentCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = e.ceilingWidth,
    o = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -t);
    if (!o  ||  o.length  <=  0) return;
    const i = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center,
    n = (e.autoFillGap ? this._roomPolygon : this._mainPartPolygon).map((e => new THREE.Vector3(e.x - i.x, e.y - i.y, 0))),
    r = GeLib.PolygonUtils.getPlaneFromPolygon(n),
    a = r.xRay,
    s = o[0].map((e => new THREE.Vector3(e.x - i.x, e.y - i.y, 0)));
    s.push(s[0]),
    s.reverse();
    const l = {

        paths: [n,
            s],
        plane: r,
        xRay: a,
        targetNormal: r.normal,
        customData: {

            userDefinedId: "main_part_extrude1"
        }
},
c = e.ceilingHeight;
let d = {

    isDuringFastComputation: e.fastComputing  ||  !1,
    docId: "ornament_ceiling_document"
};
d = WebCADModelAPI.extrudePath(d, l, c);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    d = this._addPlaneCeiling(s, i, o, t, d, "top_plane1")
}
d = this._createOrnamentPaths(e, d);
const h = {

    data: e.moldingProfileData,
    materialData: e.moldingProfileData.materialData,
    normalTexture: e.moldingProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
h.data.offsetX = 100 * h.data.profileSizeY;
const u = "molding1",
g = {

    lightSlotId: "lightslot1",
    slotMoldingId: u
};
if (e.addLightSlot  &&  !e.fastComputing) {

    const t = e.addMolding ? h : void 0;
    d = WebCADModelAPI.createLightSlot(d, s, void 0, t, g)
}
if (e.addMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = !0,
    t = s;
    d = WebCADModelAPI.addMolding(d, t, t, h, !0, !1, e, u)
}
return d
}
_createDropDownPaths(e, t) {

    const o = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center;
    let i = e.ceilingWidth + e.innerDistance;
    e.addLightSlot  &&  (i  +=  .15),
    e.addInnerLightSlot  &&  (i  +=  .15);
    const n = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -i);
    if (0   == =  n.length) return t;
    const r = n[0],
    a = e.ceilingHeight - e.innerCeilingHeight,
    s = r.map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, a)));
    s.push(s[0]);
    const l = GeLib.PolygonUtils.getPlaneFromPolygon(s),
    c = {

        paths: [s],
        plane: l,
        xRay: l.xRay,
        targetNormal: l.normal,
        customData: {

            userDefinedId: "path_extrude1"
        }
};
if (t = WebCADModelAPI.extrudePath(t, c, e.innerCeilingHeight), e.addMolding  &&  !e.addInnerLightSlot  &&  !e.fastComputing) {

    const i = {

        data: e.moldingProfileData,
        materialData: e.moldingProfileData.materialData,
        normalTexture: e.moldingProfileData.normalTexture,
        considerYRayNegate: !0,
        flipHorizontal: !1
    },
n = "molding_path1",
s = !0,
l = r.map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, a)));
l.push(l[0]),
t = WebCADModelAPI.addMolding(t, l, l, i, !1, !1, s, n)
}
if (e.addInnerLightSlot  &&  !e.fastComputing) {

    const o = {

        data: e.moldingProfileData,
        materialData: e.moldingProfileData.materialData,
        normalTexture: e.moldingProfileData.normalTexture,
        flip: !1,
        considerYRayNegate: !0
    },
i = {

    lightSlotId: "lightslot_path1",
    slotMoldingId: "molding_path1"
},
n = e.addMolding ? o : void 0;
t = WebCADModelAPI.createLightSlot(t, s, void 0, n, i)
}
return t
}
_createDropDownCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = e.ceilingWidth,
    o = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -t);
    if (!o  ||  o.length  <=  0) return;
    const i = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center,
    n = (e.autoFillGap ? this._roomPolygon : this._mainPartPolygon).map((e => new THREE.Vector3(e.x - i.x, e.y - i.y, 0))),
    r = GeLib.PolygonUtils.getPlaneFromPolygon(n),
    a = r.xRay,
    s = o[0].map((e => new THREE.Vector3(e.x - i.x, e.y - i.y, 0)));
    s.push(s[0]),
    s.reverse();
    const l = {

        paths: [n,
            s],
        plane: r,
        xRay: a,
        targetNormal: r.normal,
        customData: {

            userDefinedId: "main_body_extrude1"
        }
},
c = e.ceilingHeight;
let d = {

    isDuringFastComputation: e.fastComputing  ||  !1,
    docId: "dropdown_ceiling_document"
};
d = WebCADModelAPI.extrudePath(d, l, c);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    d = this._addPlaneCeiling(s, i, o, t, d, "top_plane1")
}
if (d = this._createDropDownPaths(e, d), e.addLightSlot  &&  !e.fastComputing) {

    const e = void 0,
    t = {

        lightSlotId: "lightslot1",
        slotMoldingId: "molding1"
    };
d = WebCADModelAPI.createLightSlot(d, s, void 0, e, t)
}
return d
}
_createAisleGridCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = (e.autoFillGap ? this._roomPathBound : this._mainPartPathBound).center,
    o = (e.autoFillGap ? this._roomPolygon : this._mainPartPolygon).map((e => new THREE.Vector3(e.x - t.x, e.y - t.y, 0))),
    i = e.ceilingHeight,
    n = this._mainPartPathBound,
    r = Math.max(n.XSize, n.YSize),
    a = Math.min(n.XSize, n.YSize),
    s = n.YSize > n.XSize,
    l = e.outerBoardWidth,
    c = a - 2 * e.outerBoardWidth,
    d = (r - 2 * l) / (e.gridNum + (e.gridNum - 1) * e.innerBoardWidthRatio),
    h = d * e.innerBoardWidthRatio;
    if (c < .05  ||  d < .05) return;
    const u = [],
    g = .5 * n.XSize,
    p = .5 * n.YSize;
    let f = 0,
    m = 0,
    y = 0,
    _ = 0;
    s ? (y = l, _ = y + c) : (f = l, m = f + c);
    for (let t = 0; t < e.gridNum; t++) {

        s ? (f = l + t * (d + h), m = f + d) : (y = l + t * (d + h), _ = y + d);
        const e = [{

                x: _,
                y: m
            },
        {

            x: _,
            y: f
        },
    {

        x: y,
        y: f
    },
{

    x: y,
    y: m
},
{

    x: _,
    y: m
}].map((e => new THREE.Vector3(e.x - g, e.y - p, 0)));
u.push(e)
}
const C = GeLib.PolygonUtils.getPlaneFromPolygon(o),
S = C.xRay,
P = [o];
P.xPushCollection(u);
const E = {

    paths: P,
    plane: C,
    xRay: S,
    targetNormal: C.normal,
    customData: {

        userDefinedId: "extrude1"
    }
};
let M = {

    isDuringFastComputation: e.fastComputing  ||  !1,
    docId: "aisle_grid_ceiling_document"
};
M = WebCADModelAPI.extrudePath(M, E, i);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    u.forEach(((e, n) => {

        const r = "top_plane" + n;
        M = this._addPlaneCeiling(e, i, o, t, M, r)
    }))
}
const v = {

    data: e.moldingProfileData,
    materialData: e.moldingProfileData.materialData,
    normalTexture: e.moldingProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
if (v.data.offsetX = 100 * v.data.profileSizeY, e.addLightSlot  &&  !e.fastComputing) {

    const t = e.addMolding ? v : void 0;
    u.forEach(((e, o) => {

        const i = {

            lightSlotId: "lightslot" + o,
            slotMoldingId: "molding" + o
        };
    M = WebCADModelAPI.createLightSlot(M, e, void 0, t, i)
}))
}
if (e.addMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = !0,
    t = [];
    u.forEach(((o, i) => {

        const n = "molding" + i;
        t.push({

            path: o,
            wholePath: o,
            profileData: v,
            bFlip: !0,
            bFlipNormal: !1,
            bKeepProfileCordinate: e,
            moldingId: n
        })
})),
M = WebCADModelAPI.addMoldings(M, t)
}
return M
}
_createEuropeanStyleCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = e.autoFillGap ? this._roomPathBound : this._mainPartPathBound,
    o = t.center,
    i = (e.autoFillGap ? this._roomPolygon : this._mainPartPolygon).map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, 0))),
    n = e.ceilingHeight;
    let r = {

        isDuringFastComputation: e.fastComputing  ||  !1,
        docId: "european_style_ceiling_document"
    };
const a = GeLib.PolygonUtils.getPlaneFromPolygon(i),
s = a.xRay,
l = e.ceilingWidth + e.arcStep,
c = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -l);
if (c.length < 1) return;
const d = c[0];
d.push(d[0]);
const h = d.map((e => new THREE.Vector3(e.x - o.x, e.y - o.y, 0))),
u = e.arcRadius,
g = WebCADModelAPI.filletPath(h, u),
p = .5 * t.XSize,
f = .5 * t.YSize,
m = p - e.ceilingWidth - e.arcRadius - e.arcStep,
y = f - e.ceilingWidth,
_ = [{

        x: -m,
        y: -y
    },
{

    x: m,
    y: -y
},
{

    x: m,
    y
},
{

    x: -m,
    y
}],
C = p - e.ceilingWidth,
S = f - e.ceilingWidth - e.arcRadius - e.arcStep,
P = [{

        x: -C,
        y: -S
    },
{

    x: C,
    y: -S
},
{

    x: C,
    y: S
},
{

    x: -C,
    y: S
}],
E = {

    operation: HSCore.Util.Collision.ClipType.union
},
M = HSCore.Util.Collision.ClipPolygon([g.points], [_, P], E);
if (0   == =  M.length) return;
const v = HSCore.Util.Collision.CleanPolygons([M[0]], .001)[0].map((e => new THREE.Vector3(e.x, e.y, 0))).slice();
v.push(v[0]),
v.reverse();
const b = {

    paths: [i,
        v],
    smoothDatas: g.smoothDatas,
    plane: a,
    xRay: s,
    targetNormal: a.normal,
    customData: {

        userDefinedId: "extrude1"
    }
};
r = WebCADModelAPI.extrudePath(r, b, n);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3;
    r = this._addPlaneCeiling(v, i, o, t, r, "top_plane1", g.smoothDatas)
}
const T = {

    data: e.flippedMoldingProfileData,
    materialData: e.flippedMoldingProfileData.materialData,
    normalTexture: e.flippedMoldingProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
T.data.offsetX = 100 * T.data.profileSizeY;
const x = "molding1",
I = {

    lightSlotId: "lightslot1",
    slotMoldingId: x
};
if (e.addLightSlot  &&  !e.fastComputing) {

    const t = e.addMolding ? T : void 0;
    r = WebCADModelAPI.createLightSlot(r, v, g.smoothDatas, t, I)
}
if (e.addMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = !0,
    t = v;
    r = WebCADModelAPI.addMolding(r, t, t, T, !0, !1, e, x)
}
return r
}
_createInnerCircleCeiling() {

    const e = this._ceilingParameters;
    if (!this.isRoomPolygonValid()) return;
    const t = e.cascadeWidth,
    o = HSCore.Util.Collision.OffsetPolygon([this._mainPartPolygon], -t);
    if (!o  ||  o.length  <=  0) return;
    const i = e.autoFillGap ? this._roomPathBound : this._mainPartPathBound,
    n = i.center,
    r = e.autoFillGap ? this._roomPolygon : this._mainPartPolygon,
    a = {

        x: this._mainPartPathBound.center.x - i.center.x,
        y: this._mainPartPathBound.center.y - i.center.y
    },
l = e.ceilingHeight,
c = o[0],
d = c.map((e => new THREE.Vector3(e.x - n.x, e.y - n.y, 0)));
d.push(d[0]),
d.reverse();
const h = r.map((e => new THREE.Vector3(e.x - n.x, e.y - n.y, 0))),
u = e.cascadeHeight,
g = c.map((e => new THREE.Vector3(e.x - n.x, e.y - n.y, u))),
p = GeLib.PolygonUtils.getPlaneFromPolygon(h),
f = {

    paths: [h,
        d],
    plane: p,
    xRay: p.xRay,
    targetNormal: p.normal,
    customData: {

        userDefinedId: "outter_extrude1"
    }
};
let m = {

    isDuringFastComputation: e.fastComputing  ||  !1,
    docId: s
};
m = WebCADModelAPI.extrudePath(m, f, l);
let y = .5 * this._mainPartPathBound.XSize - e.cascadeWidth - e.intervalWidth;
y = Math.max(y, .25);
let _ = .5 * this._mainPartPathBound.YSize - e.cascadeWidth - e.intervalWidth;
if (_ = Math.max(_, .25), e.isStandardCircle) {

    const e = Math.min(y, _);
    y = e,
    _ = e
}
const C = new THREE.Vector3(a.x, a.y, u);
let S;
e.fastComputing  &&  (S = 16);
const P = GeLib.PolygonUtils.getPlaneFromPolygon(g);
P.xRay = new THREE.Vector3(1, 0, 0);
const E = WebCADModelAPI.createCirclePath(C, P, y, _, S),
M = {

    paths: [g,
        E.points],
    smoothDatas: E.smoothDatas,
    plane: P,
    xRay: P.xRay,
    targetNormal: P.normal,
    customData: {

        userDefinedId: "circle_extrude1"
    }
};
m = WebCADModelAPI.extrudePath(m, M, l - u);
{

    const t = 5e-4,
    o = e.ceilingHeight - t,
    i = new THREE.Vector3(0, 0, u);
    m = this._addPlaneCeiling(E.points, i, o, t, m, "top_plane1", E.smoothDatas)
}
const v = {

    data: e.innerProfileData,
    materialData: e.innerProfileData.materialData,
    normalTexture: e.innerProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
v.data.offsetX = 100 * v.data.profileSizeY;
const b = {

    data: e.outerProfileData,
    materialData: e.outerProfileData.materialData,
    normalTexture: e.outerProfileData.normalTexture,
    considerYRayNegate: !0,
    flipHorizontal: !0
};
if (b.data.offsetX = 100 * b.data.profileSizeY, e.addLightSlot  &&  !e.fastComputing) {

    const t = {

        lightSlotId: "lightslot_inner_1",
        slotMoldingId: "molding_inner1"
    },
o = e.addInnerMolding ? v : void 0;
m = WebCADModelAPI.createLightSlot(m, E.points, E.smoothDatas, o, t)
}
if (e.addInnerMolding  &&  !e.addLightSlot  &&  !e.fastComputing) {

    const e = "molding_inner1",
    t = !0,
    o = E.points.slice();
    m = WebCADModelAPI.addMolding(m, o, o, v, !0, !1, t, e)
}
if (e.addOuterMolding  &&  !e.fastComputing) {

    const e = "molding_outter1",
    t = !0,
    o = d;
    m = WebCADModelAPI.addMolding(m, o, o, b, !0, !1, t, e)
}
return m
}
_createSquareCeilingWithCrossBeam() {

    const {

        ceilingThickness: e,
        ceilingOffset: t,
        beamSpacing: o,
        beamWidth: i,
        beamHeight: n,
        autoFillGap: r,
        fastComputing: a,
        rotate: s
    } = this._ceilingParameters;
if (!this.isRoomPolygonValid()) return;
const l = this._roomPathBound,
c = l.center,
d = this._roomPolygon.map((e => new THREE.Vector3(e.x - c.x, e.y - c.y, 0))),
h = GeLib.PolygonUtils.getPlaneFromPolygon(d),
u = {

    paths: [d],
    plane: h,
    xRay: h.xRay,
    targetNormal: h.normal,
    customData: {

        userDefinedId: "SquareCeiling1"
    }
};
let g = {

    isDuringFastComputation: a,
    docId: "square_ceiling_with_crossbeam"
};
g = WebCADModelAPI.extrudePath(g, u, e);
const p = l.XSize < l.YSize,
f = Math.max(l.XSize, l.YSize),
m = Math.min(l.XSize, l.YSize),
y = s ? m : f;
if (y - i > 0) {

    const e = s ? f : m,
    t = Math.floor(y / o),
    r = y - t * o,
    a = this._roomPolygon.map((e => ({

        x: e.x - l.lefttop.x,
        y: e.y - l.lefttop.y + l.YSize
    })));
for (let c = 0; c  <=  t; c++) {

    const t = c * o;
    let d;
    d = s ^ p ? [{

            x: 0,
            y: t + r / 2 - i / 2
        },
    {

        x: e,
        y: t + r / 2 - i / 2
    },
{

    x: e,
    y: t + r / 2 + i / 2
},
{

    x: 0,
    y: t + r / 2 + i / 2
}] : [{

x: t + r / 2 - i / 2,
y: 0
},
{

    x: t + r / 2 + i / 2,
    y: 0
},
{

    x: t + r / 2 + i / 2,
    y: e
},
{

    x: t + r / 2 - i / 2,
    y: e
}],
d = HSCore.Util.Collision.OffsetPolygon([d], -.01)[0];
const h = {

    operation: HSCore.Util.Collision.ClipType.inter
},
u = HSCore.Util.Collision.ClipPolygon([d], [a], h);
if (!u[0]) break;
const f = u[0].map((e => new THREE.Vector3(e.x - l.XSize / 2, e.y - l.YSize / 2, -(n - .01)))),
m = GeLib.PolygonUtils.getPlaneFromPolygon(f),
y = {

    paths: [f],
    plane: m,
    xRay: m.xRay,
    targetNormal: m.normal,
    customData: {

        userDefinedId: "beam" + c
    }
};
g = WebCADModelAPI.extrudePath(g, y, n)
}
}
return g
}
_createPitchedRoof(e) {

    const {

        ceilingThickness: t,
        ceilingOffset: o,
        beamSpacing: i,
        beamWidth: n,
        beamHeight: r,
        gradient: a,
        autoFillGap: l,
        fastComputing: c,
        rotate: d
    } = this._ceilingParameters;
if (!this.isRoomPolygonValid()) return;
const h = function (e) {

    return e.map((e => {

        let t;
        const o = new THREE.Vector2(e.x, e.y).rotateAround({

            x: 0,
            y: 0
        }, -S);
    switch (y % 4) {

        case 0:
        t = new THREE.Vector3(o.x, 0, o.y);
        break;
        case 1:
        t = new THREE.Vector3(C, o.x, o.y);
        break;
        case 2:
        t = new THREE.Vector3(_ - o.x, C, o.y);
        break;
        case 3:
        t = new THREE.Vector3(0, _ - o.x, o.y)
    }
const i = {

    x: -g / 2,
    y: -p / 2,
    z: 0
};
return t.add(i), t
}))
},
u = this._mainPartPathBound,
{

    XSize: g,
    YSize: p,
    center: f,
    lefttop: m
} = u,
y = (g < p ? d + 90 : d + 0) / 90 % 4,
_ = y % 2  ==  0 ? g : p,
C = y % 2  ==  0 ? p : g,
S = HSCore.Util.Math.toRadians(a),
P = _ / Math.cos(S),
E = t * Math.tan(S),
M = Math.floor(P / i),
v = P - M * i,
b = [];
b.push({

    x: -E,
    y: t
}),
b.push({

    x: -E + P,
    y: t
}),
b.push({

    x: P,
    y: 0
}),
b.push({

    x: 0,
    y: 0
});
const T = h(b),
x = GeLib.PolygonUtils.getPlaneFromPolygon(T),
I = {

    paths: [T],
    plane: x,
    xRay: x.xRay,
    targetNormal: x.normal,
    customData: {

        userDefinedId: "PitchedRoof_plant1"
    }
};
let w = {

    isDuringFastComputation: c,
    docId: s
};
if (w = WebCADModelAPI.extrudePath(w, I, C), e  &&  P > n)
for (let e = M; e  >=  0; e--) {

    const t = v / 2 + e * i,
    o = [];
    o.push({

        x: t + n / 2,
        y: -.001
    }, {

    x: t + n / 2,
    y: -r - .001
}, {

x: t - n / 2,
y: -r - .001
}, {

x: t - n / 2,
y: -.001
});
const a = h(o),
s = GeLib.PolygonUtils.getPlaneFromPolygon(a),
l = {

    paths: [a],
    plane: s,
    xRay: s.xRay,
    targetNormal: s.normal,
    customData: {

        userDefinedId: "PitchedRoof_beam".concat(e)
    }
};
w = WebCADModelAPI.extrudePath(w, l, C)
}
return w
}
createHerringboneCeiling(e) {

    const {

        ceilingThickness: t,
        ceilingOffset: o,
        beamSpacing: i,
        beamWidth: n,
        beamHeight: r,
        gradient: a,
        autoFillGap: l,
        fastComputing: c,
        rotate: d
    } = this._ceilingParameters;
if (!this.isRoomPolygonValid()) return;
const h = this._mainPartPathBound,
{

    XSize: u,
    YSize: g,
    center: p,
    lefttop: f
} = h,
m = d ^ u < g,
y = m ? g : u,
_ = m ? u : g,
C = HSCore.Util.Math.toRadians(a),
S = _ / 2 * Math.tan(C),
P = t / Math.cos(C),
E = [];
E.push({

    x: _ / 2,
    y: o - P
}),
E.push({

    x: _,
    y: o + S - P
}),
E.push({

    x: _,
    y: o + S
}),
E.push({

    x: _ / 2,
    y: o
}),
E.push({

    x: 0,
    y: o + S
}),
E.push({

    x: 0,
    y: o + S - P
});
const M = E.map((e => m ? new THREE.Vector3(e.x - _ / 2, -y / 2, -e.y) : new THREE.Vector3(y / 2, e.x - _ / 2, -e.y))),
v = GeLib.PolygonUtils.getPlaneFromPolygon(M),
b = {

    paths: [M],
    plane: v,
    xRay: v.xRay,
    targetNormal: v.normal,
    customData: {

        userDefinedId: "HerringboneCeiling_plant1"
    }
};
let T = {

    isDuringFastComputation: c,
    docId: s
};
if (T = WebCADModelAPI.extrudePath(T, b, y), e) {

    const e = r / Math.cos(C),
    t = new THREE.Vector3(0, 0, -e),
    a = Math.floor(y / i),
    s = y - a * i,
    l = m ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(-1, 0, 0),
    c = [];
    c.push({

        x: _ / 2,
        y: o
    }),
c.push({

    x: _,
    y: o + S
}),
c.push({

    x: _,
    y: o + S - e
}),
c.push({

    x: _ / 2,
    y: o - e
}),
c.push({

    x: 0,
    y: o + S - e
}),
c.push({

    x: 0,
    y: o + S
});
const d = c.map((e => m ? new THREE.Vector3(e.x - _ / 2, -y / 2, -e.y - .001) : new THREE.Vector3(y / 2, e.x - _ / 2, -e.y - .001)));
if (y > n)
for (let e = 0; e  <=  a; e++) {

    let o = n,
    r = s / 2 + e * i + n / 2;
    r > y ? (o = r - n - y, r = y) : r < n  &&  (o = r),
    l.setLength(r);
    const a = d.map((e => e.clone().add(l).add(t))),
    c = GeLib.PolygonUtils.getPlaneFromPolygon(a),
    h = {

        paths: [a],
        plane: c,
        xRay: c.xRay,
        targetNormal: c.normal,
        customData: {

            userDefinedId: "beam" + e
        }
};
T = WebCADModelAPI.extrudePath(T, h, o)
}
}
return T
}
_addModelPaths(e, t) {

    const o = [],
    i = new THREE.Vector3(0, 0, -1);
    return t.forEach((e => {

        const t = GeLib.PolygonUtils.getPlaneFromPolygon(e);
        if (t) {

            const n = {

                paths: [e],
                plane: t,
                xRay: t.xRay,
                targetNormal: i
            };
        o.push(n)
    }
})),
WebCADModelAPI.addPaths(e, o)
}
}
}
