/**
 * Module: module_54046
 * Original ID: 54046
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        MaterialManager: () => n
    }),
o(68396),
o(4155),
o(17449),
o(58206),
o(23895),
o(89090),
o(32310),
o(63267),
o(61227),
o(77805),
o(86352),
o(4968),
o(2121),
o(38776);
var i = o(41861);
class n {

    constructor() {

        this._originalMaterials = new Map,
        this._needUpdateMoldingMaterials = !1,
        this._profileDateType = void 0
    }
initMaterialData(e) {

    e.forEach((e => {

        const t = e.getMaterialData();
        this._originalMaterials.set(e.id, t)
    }))
}
updateMaterialData(e) {

    if (!e) return;
    const t = e.getMaterialData();
    this._originalMaterials.set(e.id, t)
}
clearMaterialData() {

    this._originalMaterials.clear()
}
removeMaterialData(e) {

    e  &&  this._originalMaterials.delete(e.id)
}
getMaterialData(e) {

    const t = this._originalMaterials.get(e.id);
    if (t) return this._generateMaterialData(e, t)
}
setMoldingMaterialDirty(e) {

    this._needUpdateMoldingMaterials = !0,
    this._profileDateType = e
}
updateMoldingMaterialData(e) {

    const t = this._originalMaterials.get(e.id);
    if (!t) return;
    if (!this._needUpdateMoldingMaterials) return;
    const o = this._updateMoldingMaterialData(e, t);
    return this._needUpdateMoldingMaterials = !1,
    this._profileDateType = void 0,
    o
}
_generateMaterialData(e, t) {

    const o = e.metadata.parameters;
    let n = t;
    if (e instanceof HSCore.Model.CustomizedCeilingModel  ||  e instanceof HSCore.Model.NCustomizedCeilingModel) return n;
    switch (o.parametricCeilingType) {

        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PlaneCeiling:
        n = this._createPlaneCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerArcCeiling:
        n = this._createCornerArcCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CircleCeiling:
        n = this._createCircleCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CascadeCeiling:
        n = this._createCascadeCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.GridCeiling:
        n = this._createGridCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerRectCeiling:
        n = this._createCornerRectCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.OrnamentCeiling:
        n = this._createOrnamentCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.DropDownCeiling:
        n = this._createDropDownCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.AisleGridCeiling:
        n = this._createAisleGridCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.EuropeanStyleCeiling:
        n = this._createEuropeanStyleCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.InnerCircleCeiling:
        n = this._createInnerCircleCeilingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.SquareCeilingWithCrossBeam:
        n = this._createSquareCeilingWithCrossBeamMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PitchedRoofWithCrossBeam:
        n = this._createPitchedRoofWithCrossBeamMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.HerringboneCeilingWithCrossBeam:
        n = this._createHerringboneCeilingWithCrossBeamMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PitchedRoof:
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.HerringboneCeiling:
        break;
        default:
        i.Logger.console.assert(!1, "create material fro parametric ceiling failed! ceiling type not supprt yet.")
    }
return n
}
_createPlaneCeilingMaterial(e, t) {

    const o = "outerface|sideFace-",
    i = e._pamatricPath.length,
    n = Array.from(t.keys()),
    r = n.filter((e => e.includes(o))),
    a = i - r.length;
    if (a  <=  0) return t;
    const s = n.find((e => e.includes("outerface|sideFace-0"))),
    l = t.get(s);
    for (let e = 0; e < a; ++e) {

        const i = r.length + e,
        n = "plane_ceiling_document/top_plane1<" + o + i + ">";
        t.set(n, _.cloneDeep(l))
    }
return t
}
_createCornerArcCeilingMaterial(e, t) {

    return t
}
_migrateLightSlot(e, t) {

    const o = /lightslot(\d+):(?=sweep_path0<sweep_path)/,
    i = Array.from(t.keys()),
    n = new Map;
    i.forEach((e => {

        const i = e.match(o);
        i  &&  n.set(i[0], t.get(e))
    }));
const r = e.getMaterialData();
Array.from(r.keys()).forEach((e => {

    if (!t.get(e)) {

        const o = e.match(/lightslot(\d+):(?=sweep_path(\d+)<sweep_path)/);
        o  &&  t.set(e, _.cloneDeep(n.get(o[0])))
    }
}))
}
_createCircleCeilingMaterial(e, t) {

    return this._migrateLightSlot(e, t),
    t
}
_migrateCascadeCeilingLightSlotMaterial(e, t) {

    const o = e.metadata.parameters,
    i = Array.from(t.keys()),
    n = i.filter((e => e.includes("lightslot1")));
    if (0   == =  n.length) return t;
    const r = "lightslot2",
    a = i.filter((e => e.includes(r)));
    o.addLightSlotLevel2  &&  0   == =  a.length  &&  n.slice().forEach((e => {

        const o = t.get(e),
        i = e.replace(/lightslot1/g, r);
        t.set(i, o)
    }));
const s = "lightslot3",
l = i.filter((e => e.includes(s)));
return o.addLightSlotLevel3  &&  0   == =  l.length  &&  n.slice().forEach((e => {

    const o = t.get(e),
    i = e.replace(/lightslot1/g, s);
    t.set(i, o)
})),
t
}
_migrateCascadeCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters,
    i = Array.from(t.keys()),
    n = i.filter((e => e.includes("molding1")));
    if (0   == =  n.length) return t;
    const r = "molding2",
    a = i.filter((e => e.includes(r)));
    o.addMoldingLevel2  &&  0   == =  a.length  &&  n.slice().forEach((e => {

        const o = t.get(e),
        i = e.replace(/molding1/g, r);
        t.set(i, o)
    }));
const s = "molding3",
l = i.filter((e => e.includes(s)));
return o.addMoldingLevel3  &&  0   == =  l.length  &&  n.slice().forEach((e => {

    const o = t.get(e),
    i = e.replace(/molding1/g, s);
    t.set(i, o)
})),
t
}
_migrateSweepPathMaterial(e, t) {

    const o = e._pamatricPath.length,
    i = /sweep1:sweep_path0<sweep_path\d+\|sweep_profile1/,
    n = Array.from(t.keys()),
    r = n.filter((e => e.match(i))),
    a = o - r.length;
    if (a  <=  0) return t;
    const s = n.filter((e => e.includes("sweep1:sweep_path0<sweep_path1|sweep_profile")));
    for (let e = 0; e < a; ++e) {

        const o = "<sweep_path" + (r.length + e);
        s.slice().forEach((e => {

            const i = t.get(e),
            n = e.replace(/<sweep_path1/, o);
            t.set(n, i)
        }))
}
return t
}
_migrateSweepProfileMaterial(e, t) {

    const o = e.metadata.parameters.profileType,
    i = /sweep1:sweep_path0<sweep_path0\|sweep_profile/;
    let n = 1;
    switch (Array.from(t.keys()).filter((e => e.match(i))).length) {

        case 3:
        case 4:
        n = 1;
        break;
        case 5:
        case 6:
        n = 2;
        break;
        case 7:
        case 8:
        n = 3
    }
if (n  >=  o) return t;
const r = e.getMaterialData();
return Array.from(r.keys()).forEach((e => {

    let o = t.get(e);
    if (!o) {

        var i;
        const n = null   == =  (i = e.match(/(?:sweep_profile)(\d)/))  ||  void 0   == =  i ? void 0 : i[1];
        o = /sweep1:sweep_path0<sweep_path0/.test(e)  &&  n % 2  ==  0 ? t.get("cascade_ceiling_document/sweep1:sweep_path0<sweep_path0|sweep_profile2>") : t.get(e.replace(/sweep_profile\d/, "sweep_profile3"))
    }
t.set(e, o)
})),
t
}
_migrateCascadeCeilingSideFaceMaterial(e, t) {

    return this._migrateSweepProfileMaterial(e, t),
    this._migrateSweepPathMaterial(e, t),
    t
}
_createCascadeCeilingMaterial(e, t) {

    return this._migrateCascadeCeilingMoldingMaterial(e, t),
    this._migrateCascadeCeilingLightSlotMaterial(e, t),
    this._migrateLightSlot(e, t),
    this._migrateCascadeCeilingSideFaceMaterial(e, t),
    t
}
_createGridCeilingMaterial(e, t) {

    const o = e.metadata.parameters,
    i = /top_plane(\d+)_(\d+)<bottomFace>/,
    n = Array.from(t.keys()),
    r = n.filter((e => e.match(i))),
    a = r.map((e => parseInt(e.replace(/\D*top_plane(\d+)_(\d+)\D*/, "$1")))),
    s = Math.max(...a) + 1,
    l = r.map((e => parseInt(e.replace(/\D*top_plane(\d+)_(\d+)\D*/, "$2")))),
    c = Math.max(...l) + 1;
    if (o.gridXNum  <=  c  &&  o.gridYNum  <=  s) return t;
    const d = n.filter((e => e.includes("top_plane0_0")));
    for (let e = 0; e < o.gridYNum; ++e)
    for (let i = 0; i < o.gridXNum; ++i) {

        if (e < s  &&  i < c) continue;
        const o = "top_plane" + e + "_" + i;
        d.slice().forEach((e => {

            const i = t.get(e),
            n = e.replace(/top_plane0_0/, o);
            t.set(n, i)
        }))
}
const h = s * c,
u = n.filter((e => e.includes("holeface0")));
for (let e = 0; e < o.gridYNum; ++e)
for (let i = 0; i < o.gridXNum; ++i) {

    const n = e * o.gridXNum + i;
    if (n < h) continue;
    const r = "holeface" + n;
    u.slice().forEach((e => {

        const o = t.get(e),
        i = e.replace(/holeface0/, r);
        t.set(i, o)
    }))
}
const g = n.filter((e => e.includes("top_molding0_0"))),
p = n.filter((e => e.includes("bottom_molding0_0")));
if (g.length < 1  &&  p.length < 1) return t;
for (let e = 0; e < o.gridYNum; ++e)
for (let i = 0; i < o.gridXNum; ++i) {

    if (e < s  &&  i < c) continue;
    const o = "top_molding" + e + "_" + i;
    g.slice().forEach((e => {

        const i = t.get(e),
        n = e.replace(/top_molding0_0/g, o);
        t.set(n, i)
    }));
const n = "bottom_molding" + e + "_" + i;
p.slice().forEach((e => {

    const o = t.get(e),
    i = e.replace(/bottom_molding0_0/g, n);
    t.set(i, o)
}))
}
return t
}
_createCornerRectCeilingMaterial(e, t) {

    return t
}
_createOrnamentCeilingMaterial(e, t) {

    return t
}
_createDropDownCeilingMaterial(e, t) {

    return t
}
_createAisleGridCeilingMaterial(e, t) {

    const o = e.metadata.parameters.gridNum,
    i = /top_plane(\d)*<bottomFace>/,
    n = Array.from(t.keys()),
    r = n.filter((e => e.match(i))).length,
    a = o - r;
    if (a  <=  0) return t;
    const s = n.filter((e => e.includes("top_plane0")));
    for (let e = 0; e < a; ++e) {

        const o = "top_plane" + (r + e);
        s.slice().forEach((e => {

            const i = t.get(e),
            n = e.replace(/top_plane0/, o);
            t.set(n, i)
        }))
}
const l = n.filter((e => e.includes("holeface0")));
for (let e = 0; e < a; ++e) {

    const o = "holeface" + (r + e);
    l.slice().forEach((e => {

        const i = t.get(e),
        n = e.replace(/holeface0/, o);
        t.set(n, i)
    }))
}
const c = n.filter((e => e.includes("lightslot0")));
if (c.length < 1) return t;
for (let e = 0; e < a; ++e) {

    const o = "lightslot" + (r + e);
    c.slice().forEach((e => {

        const i = t.get(e),
        n = e.replace(/lightslot0/g, o);
        t.set(n, i)
    }))
}
return t
}
_createEuropeanStyleCeilingMaterial(e, t) {

    return t
}
_createInnerCircleCeilingMaterial(e, t) {

    return this._migrateLightSlot(e, t),
    t
}
_createSquareCeilingWithCrossBeamMaterial(e, t) {

    const o = e.getMaterialData(),
    i = t.get("square_ceiling_with_crossbeam/beam0"),
    n = t.get("square_ceiling_with_crossbeam/beam0<outerface|sideFace-0>"),
    r = t.get("square_ceiling_with_crossbeam/beam0<outerface|sideFace-1>"),
    a = t.get("square_ceiling_with_crossbeam/beam0<outerface|sideFace-2>"),
    s = t.get("square_ceiling_with_crossbeam/beam0<outerface|sideFace-3>"),
    l = t.get("square_ceiling_with_crossbeam/beam0<bottomFace>");
    if (!i) return;
    const c = o.keys();
    let d = c.next();
    for (; !d.done;) {

        const e = d.value;
        d = c.next(),
        t.has(e)  ||  (e.includes("sideFace-0") ? t.set(e, n) : e.includes("sideFace-1") ? t.set(e, r) : e.includes("sideFace-2") ? t.set(e, a) : e.includes("sideFace-3") ? t.set(e, s) : e.includes("<bottomFace>") ? t.set(e, l) : t.set(e, i))
    }
return t
}
_createPitchedRoofWithCrossBeamMaterial(e, t) {

    const o = e.getMaterialData(),
    i = t.get("inner_circle_ceiling/PitchedRoof_beam0"),
    n = t.get("inner_circle_ceiling/PitchedRoof_beam0<outerface|sideFace-0>"),
    r = t.get("inner_circle_ceiling/PitchedRoof_beam0<outerface|sideFace-1>"),
    a = t.get("inner_circle_ceiling/PitchedRoof_beam0<outerface|sideFace-2>"),
    s = t.get("inner_circle_ceiling/PitchedRoof_beam0<outerface|sideFace-3>"),
    l = t.get("inner_circle_ceiling/PitchedRoof_beam0<bottomFace>");
    if (!i) return;
    const c = o.keys();
    let d = c.next();
    for (; !d.done;) {

        const e = d.value;
        d = c.next(),
        t.has(e)  ||  (e.includes("sideFace-0") ? t.set(e, n) : e.includes("sideFace-1") ? t.set(e, r) : e.includes("sideFace-2") ? t.set(e, a) : e.includes("sideFace-3") ? t.set(e, s) : e.includes("<bottomFace>") ? t.set(e, l) : t.set(e, i))
    }
return t
}
_createHerringboneCeilingWithCrossBeamMaterial(e, t) {

    const o = e.getMaterialData(),
    i = t.get("inner_circle_ceiling/beam0"),
    n = t.get("inner_circle_ceiling/beam0<outerface|sideFace-0>"),
    r = t.get("inner_circle_ceiling/beam0<outerface|sideFace-1>"),
    a = t.get("inner_circle_ceiling/beam0<outerface|sideFace-2>"),
    s = t.get("inner_circle_ceiling/beam0<outerface|sideFace-3>"),
    l = t.get("inner_circle_ceiling/beam0<outerface|sideFace-4>"),
    c = t.get("inner_circle_ceiling/beam0<outerface|sideFace-5>"),
    d = t.get("inner_circle_ceiling/beam0<bottomFace>");
    if (!i) return;
    const h = o.keys();
    let u = h.next();
    for (; !u.done;) {

        const e = u.value;
        u = h.next(),
        t.has(e)  ||  (e.includes("sideFace-0") ? t.set(e, n) : e.includes("sideFace-1") ? t.set(e, r) : e.includes("sideFace-2") ? t.set(e, a) : e.includes("sideFace-3") ? t.set(e, s) : e.includes("sideFace-4") ? t.set(e, l) : e.includes("sideFace-5") ? t.set(e, c) : e.includes("<bottomFace>") ? t.set(e, d) : t.set(e, i))
    }
return t
}
_updateMoldingMaterialData(e, t) {

    switch (e.metadata.parameters.parametricCeilingType) {

        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CircleCeiling:
        this._updateCircleCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CascadeCeiling:
        this._updateCascadeCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.GridCeiling:
        this._updateGridCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerRectCeiling:
        this._updateCornerRectCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.OrnamentCeiling:
        this._updateOrnamentCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.DropDownCeiling:
        this._updateDropDownCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.EuropeanStyleCeiling:
        this._updateEuropeanStyleCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.InnerCircleCeiling:
        this._updateInnerCircleCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PlaneCeiling:
        this._updatePlaneCeilingMoldingMaterial(e, t);
        break;
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerArcCeiling:
        case HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.AisleGridCeiling:
        break;
        default:
        i.Logger.console.assert(!1, "update molding material fro parametric ceiling failed! ceiling type not support yet.")
    }
}
_updateMoldingMaterial(e, t, o, i) {

    const n = Array.from(o.keys()).filter((t => t.includes(e)));
    if (0  ! ==   n.length) n.forEach((e => {

        const i = o.get(e);
        i  &&  i.rotation  ! ==   t.rotation  &&  (i.rotation = t.rotation), o.set(e, _.cloneDeep(t))
    }));
else {

    const n = i.getMaterialData();
    Array.from(n.keys()).filter((t => t.includes(e))).forEach((e => {

        const i = o.get(e);
        i  &&  i.rotation  ! ==   t.rotation  &&  (i.rotation = t.rotation), o.set(e, _.cloneDeep(t))
    }))
}
}
_updateCircleCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (!o.addMolding) return;
    const i = o.moldingProfileData.materialData;
    this._updateMoldingMaterial("molding1", i, t, e)
}
_updatePlaneCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (!o.addMolding) return;
    const i = o.moldingProfileData.materialData;
    this._updateMoldingMaterial("molding1", i, t, e)
}
_updateCascadeCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (o.addInnerMolding  &&  "innerProfileData"   == =  this._profileDateType) {

        const i = o.innerProfileData.materialData,
        n = "molding_inner1";
        this._updateMoldingMaterial(n, i, t, e)
    }
if (o.addMolding  &&  "level1ProfileData"   == =  this._profileDateType) {

    const i = o.level1ProfileData.materialData,
    n = "molding1";
    this._updateMoldingMaterial(n, i, t, e)
}
if (o.addMoldingLevel2  &&  "level2ProfileData"   == =  this._profileDateType) {

    const i = o.level2ProfileData.materialData,
    n = "molding2";
    this._updateMoldingMaterial(n, i, t, e)
}
if (o.addMoldingLevel3  &&  "level3ProfileData"   == =  this._profileDateType) {

    const i = o.level3ProfileData.materialData,
    n = "molding3";
    this._updateMoldingMaterial(n, i, t, e)
}
}
_updateCornerRectCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters,
    i = o.moldingProfileData.materialData;
    this._updateMoldingMaterial("molding1", i, t, e);
    const n = o.flippedMoldingProfileData.materialData;
    this._updateMoldingMaterial("molding_outter1", n, t, e)
}
_updateOrnamentCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (!o.addMolding) return;
    const i = o.moldingProfileData.materialData;
    this._updateMoldingMaterial("molding1", i, t, e)
}
_updateDropDownCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (!o.addMolding) return;
    const i = o.moldingProfileData.materialData;
    this._updateMoldingMaterial("molding_path1", i, t, e)
}
_updateGridCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (!o.addMolding) return;
    const i = o.moldingProfileData.materialData,
    n = /(top|bottom)_molding\d+_\d+/;
    Array.from(t.keys()).filter((e => e.match(n))).forEach((e => {

        t.set(e, _.cloneDeep(i))
    }))
}
_updateInnerCircleCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (o.addInnerMolding  &&  "innerProfileData"   == =  this._profileDateType) {

        const i = "molding_inner1",
        n = o.innerProfileData.materialData;
        this._updateMoldingMaterial(i, n, t, e)
    }
if (o.addOuterMolding  &&  "outerProfileData"   == =  this._profileDateType) {

    const i = "molding_outter1",
    n = o.outerProfileData.materialData;
    this._updateMoldingMaterial(i, n, t, e)
}
}
_updateEuropeanStyleCeilingMoldingMaterial(e, t) {

    const o = e.metadata.parameters;
    if (!o.addMolding) return;
    const i = o.flippedMoldingProfileData.materialData;
    this._updateMoldingMaterial("molding1", i, t, e)
}
}
}
