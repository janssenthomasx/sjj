/**
 * Module: module_23408
 * Original ID: 23408
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PAssemblyUtil: () => n
    }),
o(60537),
o(53209),
o(35633),
o(61227),
o(77805),
o(86352),
o(4968);
var i = o(34732);
const n = {

    getPExtrudingHeight(e) {

        const t = e.getPaths(),
        o = HSCore.Util.Entity.getParentPAssembly(e);
        let i = e.z + e.height;
        return t  &&  t[0]  &&  t[0][0]  &&  (i  +=  t[0][0].z),
        o  &&  (i  +=  o.z),
        i
    },
getSwingDoor(e) {

    const t = [];
    return e.forEachChild((e => {

        e instanceof HSCore.Model.PAssembly  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoor)  &&  t.push(e)
    })),
t
},
getBounding(e, t) {

    const o = e.boundInternal;
    o.reset();
    const r = [HSCatalog.ContentTypeEnum.CabinetDoor,
        HSCatalog.ContentTypeEnum.CabinetDrawer,
        HSCatalog.ContentTypeEnum.DrawerDoor,
        HSCatalog.ContentTypeEnum.CabinetFlipDoor],
    a = {

        x: 0,
        y: 0
    },
s = e.getChild("doorAssembly");
let l = 0,
c = e.getStateById("ID_door_gap");
c = c ? c.__value : 0;
let d = 0;
if (!i.PAssemblyBody.isFiveCornerCabinet(e)  &&  !i.PAssemblyBody.isStrightCornerCabinet(e)  &&  !i.PAssemblyBody.isCornerWardrobe(e))
if (s) {

    if (s._content) {

        const e = s._content,
        t = Object.values(e.children).find((e => e._content  &&  e._content.metadata  &&  e._content.metadata.contentType  &&  e._content.metadata.contentType.isTypeOf(r)));
        t  &&  (l = t.YLength),
        l  +=  c
    }
} else {

let t = n.getSwingDoor(e);
if (t = t.filter((e => Object.values(e.children).length > 0)), t.length > 0) {

    const o = t[0].localId + "_indent_front";
    d = e.states[o] ? e.states[o].__value : 0,
    l = d + c
}
}
e.doorThickness = l;
let h = -e.XSize / 2,
u = e.XSize / 2,
g = -e.YSize / 2,
p = e.YSize / 2;
"number"  ==  typeof t  &&  (h  -=  t, u  +=  t, g  -=  t, p  +=  t);
const f = HSCatalog.ContentTypeEnum.ext_CabinetMolding.concat([HSCatalog.ContentTypeEnum.Countertop]);
if (e.metadata.contentType.isTypeOf(f)) {

    const t = [];
    if (e.forEachChild((e => {

        (e.instanceOf(HSConstants.ModelClass.NgPExtruding)  ||  e.instanceOf(HSConstants.ModelClass.NgPMolding))  &&  t.push(e)
    })), t.sort(((e, t) => e.instanceOf(HSConstants.ModelClass.NgPExtruding) ? -1 : 1)), t.length > 0) {

    const e = t[0];
    e.refreshBoundInternal(),
    Array.isArray(e.outline)  &&  e.outline.length > 0  &&  (h = e.outline[0].x, u = e.outline[1].x, p = e.outline[2].y, g = e.outline[0].y)
}
}
e.outline[3] = {

    x: h,
    y: p
},
e.outline[2] = {

    x: u,
    y: p
},
e.outline[1] = {

    x: u,
    y: g - l
},
e.outline[0] = {

    x: h,
    y: g - l
};
for (let t = 0; t < e.outline.length; ++t) e.outline[t] = HSCore.Util.Math.rotatePointCW(a, e.outline[t], e.rotation).add(e),
o.appendPoint(e.outline[t]);
return o
},
isUnitWardrobeInFrame: e => e instanceof HSCore.Model.PAssembly  &&  !(!e.contentType  ||  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.UnitWardrobe))  &&  e.getUniqueParent() instanceof HSCore.Model.PAssembly,
removeChildByLocalId(e, t) {

    const o = e.getChild(t);
    o  &&  e.removeChild(o.ID)
},
operateDoorCoreBoard(e, t, o, i, n, r, a) {

    const s = "id_doorcore_" + o;
    t.parameters = {

        x: s + "_position_x",
        y: s + "_position_y",
        z: s + "_position_z",
        XLength: s + "_length_x",
        YLength: s + "_length_y",
        ZLength: s + "_length_z"
    },
t.localId = s,
n ? (t.layoutInfo = {

    start: r,
    direction: a
}, t.needClip = n) : (t.layoutInfo = void 0, t.needClip = !1);
const l = [{

        _des: "门芯" + o + " x位置方向",
        isEditable: !1,
        localId: s + "_position_x",
        value: 0
    },
{

    _des: "门芯" + o + " y位置方向",
    isEditable: !1,
    localId: s + "_position_y",
    value: 0
},
{

    _des: "门芯" + o + " z位置方向",
    isEditable: !1,
    localId: s + "_position_z",
    value: 0
},
{

    _des: "门芯" + o + " XLength",
    isEditable: !1,
    localId: s + "_length_x",
    value: .10313
},
{

    _des: "门芯" + o + " YLength",
    isEditable: !1,
    localId: s + "_length_y",
    value: .00707
},
{

    _des: "门芯" + o + " ZLength",
    isEditable: !1,
    localId: s + "_length_z",
    value: .55971
}];
let c;
if ("x"  ==  a ? c = [{

        _des: "计算门芯" + o + " ZLength",
        localId: s + "_length_z_eq",
        type: "position",
        equation: s + "_length_z = HEIGHT"
    }] : "z"  ==  a  &&  (c = [{

    _des: "计算门芯" + o + " XLength",
    localId: s + "_length_x_eq",
    type: "position",
    equation: s + "_length_x = WIDTH"
}]), i) {

let o,
i;
l.forEach((t => {

    const i = JSON.parse(JSON.stringify(t));
    o = new HSCore.State.State, o.init(i), e.addState(o)
})),
c.forEach((t => {

    const o = JSON.parse(JSON.stringify(t));
    i = new HSCore.Constraint.EquationConstraint, i.init(o, e.states), e.addConstraint(i)
})),
e.insertChild(t)
} else l.forEach((t => {

e.removeStatesByChildId(t.localId)
})),
c.forEach((t => {

    e.removeConstraintsByChildId(t.localId, !0)
})),
this.removeChildByLocalId(e, s)
},
resizeParamGussetDoor(e, t, o) {

    const i = t.XLength,
    n = t.ZLength;
    let r,
    a,
    s,
    l,
    c;
    if (i < n) {

        if (r = Math.ceil(e.XLength / i), c = e.XLength % i, a = Object.values(e.children).length, a < r) {

            a.length  ||  this.operateDoorCoreBoard(e, o, a, !1, !1, void 0, "x"),
            a = Object.values(e.children).length;
            for (let t = a; t < r; t++) this.operateDoorCoreBoard(e, o, t + 1, !0, t  ==  r - 1, c, "x")
        } else
    for (let t = a; t > r; t--) this.operateDoorCoreBoard(e, o, t, !1, t  ==  r - 1, c, "x");
    s = Object.values(e.states),
    l = e.states.WIDTH;
    for (let o = 0; o < s.length; o++) e.states["id_doorcore_" + (o + 1) + "_position_x"]  &&  (e.states["id_doorcore_" + (o + 1) + "_position_x"].value = -l.value / 2 + (o + 1) * t.XLength - t.XLength / 2)
} else {

if (r = Math.ceil(e.ZLength / n), a = Object.values(e.children).length, c = e.ZLength % n, a < r) {

    a.length  ||  this.operateDoorCoreBoard(e, o, a, !1, !1, void 0, "z"),
    a = Object.values(e.children).length;
    for (let t = a; t < r; t++) this.operateDoorCoreBoard(e, o, t + 1, !0, t  ==  r - 1, c, "z")
} else
for (let t = a; t > r; t--) this.operateDoorCoreBoard(e, o, t, !1, t  ==  r - 1, c, "z");
s = Object.values(e.states),
l = e.states.HEIGHT;
for (let o = 0; o < s.length; o++) e.states["id_doorcore_" + (o + 1) + "_position_z"]  &&  (e.states["id_doorcore_" + (o + 1) + "_position_z"].value = l.value - (o + 1) * t.ZLength)
}
s = Object.values(e.states);
for (let o = 0; o < s.length; o++) {

    const i = e.states["id_doorcore_" + (o + 1) + "_length_x"],
    n = e.states["id_doorcore_" + (o + 1) + "_length_y"],
    r = e.states["id_doorcore_" + (o + 1) + "_length_z"];
    i  &&  n  &&  r  &&  (i.value = t.XLength, n.value = t.YLength, r.value = t.ZLength)
}
e.compute()
}
}
}
