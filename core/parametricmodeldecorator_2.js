/**
 * Module: ParametricModelDecorator
 * Original ID: 36995
 * Exports: ParametricModelDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricModelDecorator = void 0;
const i = o(55256);
class n {

    constructor(e) {

        this.entity = e
    }
getModelData() {

    var e;
    return null   == =  (e = this.entity.parameters)  ||  void 0   == =  e ? void 0 : e.modelData
}
getVariableNameByRef(e) {

    let t;
    const o = this.getModelData(),
    i = null  ==  o ? void 0 : o.dataModel.brepShells;
    if (!i  ||  !Array.isArray(i)) return;
    const n = e.split(`${
        this.entity.tag
    }/`)[1].split("/"),
r = n[0],
a = n[1]   == =  r ? `${
    n[1]
}/${
n[2]
}` : n[1];
for (const e of i) {

    let o,
    i = !1;
    if (this.isTopLevelModel() ? i = r  ==  e.eId : this.isSubpart()  &&  (i = !!e.shells.find((e => e.tag   == =  r))), !i) continue;
    const n = e.materials.get(a);
    if (o = !n  ||  n.regions  ||  n.pats ? e.materials.get("") : e.materials.get(a), !o) continue;
    const s = null  ==  o ? void 0 : o.refVariable;
    if (s) {

        t = s.includes("#") ? s.split("#")[1] : s;
        break
    }
}
return t
}
isTopLevelModel() {

    return this.entity instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  this.entity instanceof HSCore.Model.NCPBackgroundWallUnit  ||  this.entity instanceof HSCore.Model.ParametricBathroomCabinet  ||  this.entity instanceof HSCore.Model.ParametricCurtain
}
isSubpart() {

    return this.entity instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  this.entity instanceof HSCore.Model.ParametricContentSubpart
}
getFaceTagsByVariableNames(e) {

    var t;
    const o = [],
    i = this.getModelData(),
    n = null   == =  (t = null  ==  i ? void 0 : i.dataModel)  ||  void 0   == =  t ? void 0 : t.brepShells;
    if (!n  ||  !Array.isArray(n)) return [];
    for (const t of n)
    for (const i of t.materials.keys()) {

        const n = t.materials.get(i),
        r = null  ==  n ? void 0 : n.refVariable;
        if (!r) continue;
        const a = r.includes("#") ? r.split("#")[1] : r,
        s = HSCore.Util.NCustomizedFeatureModel.getRefRootVariables(this.entity, a);
        if (e.find((e => s.includes(e))))
        for (const e of t.shells) (i  &&  ""  ! ==   i ? e.getFaceByTag(i) ? [e.getFaceByTag(i)] : [] : e.getFaces()).forEach((e => {

            if ("string"  ==  typeof t.eId) {

                const i = e.tag.replace(t.eId + "/", "");
                o.push(i)
            } else o.push(e.tag)
    }))
}
return o
}
getFacesInfoByVariableName(e) {

    if (!e  ||  !this.entity) return [];
    const t = [],
    o = i => {

        const n = new HSCore.Model.ParametricModelDecorator(i).getModelData();
        if (n  &&  n.dataModel.brepShells) {

            for (const o of n.dataModel.brepShells)
            for (const n of o.materials.keys()) {

                const r = o.materials.get(n);
                if (r  &&  r.refVariable) {

                    const a = r.refVariable.includes("#") ? r.refVariable.split("#")[1] : r.refVariable;
                    HSCore.Util.NCustomizedFeatureModel.getRefRootVariables(i, a).includes(e)  &&  (""   == =  n ? o.shells.forEach((e => {

                        e.getFaces().forEach((e => {

                            t.push({

                                entity: i,
                                faceTag: e.tag,
                                isFaceSupportPaintMaterial: i.facematerialmap.has(e.tag)
                            })
                    }))
            })) : o.shells.forEach((e => {

            e.getFaces().forEach((e => {

                e.tag   == =  n  &&  t.push({

                    entity: i,
                    faceTag: e.tag,
                    isFaceSupportPaintMaterial: i.facematerialmap.has(e.tag)
                })
        }))
})))
}
}
i.forEachChild((e => {

    (e instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  e instanceof HSCore.Model.ParametricContentSubpart)  &&  o(e)
}))
}
};
return o(this.entity),
t
}
getMinMoveVecToWall(e) {

    this.entity.refreshBoundInternal();
    const t = function (t) {

        const o = HSCore.Util.Math.getClosestSegmentPoint(t, e.from, e.to);
        return new HSCore.Util.Math.Vec2(o.x - t.x, o.y - t.y)
    },
o = t(this.entity);
if (HSCore.Util.Math.isZero(o.magnitude())) return {

    x: 0,
    y: 0
};
let i,
n;
this.entity.outline.forEach((e => {

    const r = t(e),
    a = HSCore.Util.Math.Vec2.dot(r, o);
    i ? a < n  &&  (n = a, i = r) : (n = Number.MAX_VALUE, i = r)
}));
const r = o.normalize().scale(e.width / 2);
return i.subtract(r)
}
static getParentByEntityTypes(e, t) {

    let o = e.getUniqueParent();
    for (; o;) {

        if (o.Class  &&  t.includes(o.Class)) return o;
        o = o.getUniqueParent()
    }
}
getTopLevelModel() {

    if (this.entity instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  this.entity instanceof HSCore.Model.NCPBackgroundWallUnit  ||  this.entity instanceof HSCore.Model.ParametricCurtain  ||  this.entity instanceof HSCore.Model.ParametricBathroomCabinet) return this.entity;
    if (this.entity instanceof HSCore.Model.NCPBackgroundWallBase  ||  this.entity instanceof HSCore.Model.NCPBackgroundWallArray  ||  this.entity instanceof HSCore.Model.NCPBackgroundWallContent  ||  this.entity instanceof HSCore.Model.ParametricContentBase  ||  this.entity instanceof HSCore.Model.ParametricModelArray  ||  this.entity instanceof HSCore.Model.ParametricModelContent) {

        const e = n.getParentByEntityTypes(this.entity, [HSConstants.ModelClass.NCustomizedParametricBackgroundWall, HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.ParametricCurtain, HSConstants.ModelClass.ParametricBathroomCabinet]);
        if (e) return e
    }
}
static getLocalToBaseMatrix(e, t) {

    if (t  ||  (t = new i.Matrix4), e instanceof HSCore.Model.ParametricModelArray) e.parent  &&  this.getLocalToBaseMatrix(e.parent, t);
    else if (e instanceof HSCore.Model.ParametricModelContent  ||  e instanceof HSCore.Model.NCPBackgroundWallBase  ||  e instanceof HSCore.Model.ParametricContentBase) {

        const o = (new i.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray());
        t.preMultiply(o),
        e.parent  &&  this.getLocalToBaseMatrix(e.parent, t)
    }
return t
}
}
t.ParametricModelDecorator = n
}
