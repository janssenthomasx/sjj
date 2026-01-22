/**
 * Module: MoldingUtil
 * Original ID: 85493
 * Exports: MoldingUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoldingUtil = void 0;
const i = o(14502),
n = o(83549),
r = o(36643),
a = o(82625),
s = o(4958),
l = o(33696),
c = {

    createFromType(e) {

        let t;
        return e   == =  i.MoldingTypeEnum.Cornice ? t = new r.Cornice : e   == =  i.MoldingTypeEnum.Baseboard ? t = new n.Baseboard : e   == =  i.MoldingTypeEnum.WallBoardBaseboard ? t = new HSCore.Model.WallBoardBaseboard : e   == =  i.MoldingTypeEnum.WallBoardWaistLine ? t = new HSCore.Model.WallBoardWaistLine : e   == =  i.MoldingTypeEnum.CustomizedModelMolding ? t = new HSCore.Model.CustomizedModelMolding : e   == =  i.MoldingTypeEnum.NCustomizedModelMolding ? t = new HSCore.Model.NCustomizedModelMolding : e   == =  i.MoldingTypeEnum.Mitre  &&  (t = new HSCore.Model.Mitre),
        t  &&  (t.type = e),
        t
    },
copyMoldingAttribute(e, t) {

    t instanceof HSCore.Model.WallMolding ? (e.XSize = t.XSize, e.YSize = t.YSize, e.height = t.height, e.thickness = t.thickness) : t.entityAttribute  &&  (e.XSize = t.entityAttribute.XSize, e.YSize = t.entityAttribute.YSize, e.height = t.entityAttribute.height, e.thickness = t.entityAttribute.thickness)
},
createBaseboardTopoPather: e => new s.BaseboardTopoPather(e.toponame, e.isAux, 0, 1, e.curve3d),
createCorniceTopoPather: e => new l.CorniceTopoPather(e.toponame, e.isAux, 0, 1, e.curve3d),
addToFace(e, t) {

    e  &&  (e.assignTo(t), t.addMolding(e), e instanceof HSCore.Model.Baseboard  &&  (e.offset > 0 ? HSCore.Util.Face.makeHoleForMolding(e) : t.holes = t.holes.filter((e => "MoldingHole"  ! ==   e.type))), HSCore.Util.Molding.dirtyNeighborMoldingsByFacetype(t, e.type))
},
mergeBaseboard(e, t) {

    var o,
    i;
    if (Math.abs(e.XSize - t.XSize) > 1e-6  ||  Math.abs(e.YSize - t.YSize) > 1e-6) return;
    if ((null   == =  (o = e.material)  ||  void 0   == =  o ? void 0 : o.seekId)  ! ==   (null   == =  (i = t.material)  ||  void 0   == =  i ? void 0 : i.seekId)) return;
    const n = e.calcSweepPath(!1),
    r = t.calcSweepPath(!1);
    if (n[0].getStartPt().equals(r[r.length - 1].getEndPt())) {

        const o = e.getStartTopoPather(),
        i = t.getEndTopoPather();
        if (!o  ||  !i) return;
        if (o.getSweepPath().getStartTangent().reversed().isSameDirection(i.getSweepPath().getEndTangent())) return;
        const n = e.clone();
        if (o.index   == =  i.index  &&  o.isAux   == =  i.isAux) {

            const r = [];
            for (const t of e.topoPathers) t  ! ==   o  &&  r.push(t);
            for (const e of t.topoPathers) e  ! ==   i  &&  r.push(e);
            r.push(this.mergeBaseboardTopoPather(o, i)),
            n.topoPathers = r
        } else n.topoPathers = [...e.topoPathers,
        ...t.topoPathers];
    return n
}
if (r[0].getStartPt().equals(n[n.length - 1].getEndPt())) {

    const o = e.getStartTopoPather(),
    i = t.getEndTopoPather();
    if (!o  ||  !i) return;
    if (i.getSweepPath().getStartTangent().reversed().isSameDirection(o.getSweepPath().getEndTangent())) return;
    const n = e.clone();
    if (o.index   == =  i.index  &&  o.isAux   == =  i.isAux) {

        const r = [];
        for (const t of e.topoPathers) t  ! ==   o  &&  r.push(t);
        for (const e of t.topoPathers) e  ! ==   i  &&  r.push(e);
        const a = this.mergeBaseboardTopoPather(o, i);
        a  &&  (r.push(a), n.topoPathers = r)
    } else n.topoPathers = [...e.topoPathers,
    ...t.topoPathers];
return n
}
},
mergeCornice(e, t) {

    var o,
    i;
    if (Math.abs(e.XSize - t.XSize) > 1e-6  ||  Math.abs(e.YSize - t.YSize) > 1e-6) return;
    if (Math.abs(e.offset - t.offset) > 1e-6) return;
    if ((null   == =  (o = e.material)  ||  void 0   == =  o ? void 0 : o.seekId)  ! ==   (null   == =  (i = t.material)  ||  void 0   == =  i ? void 0 : i.seekId)) return;
    const n = e.sweepPath,
    r = t.sweepPath;
    if (n[0].getStartPt().equals(r[r.length - 1].getEndPt())) {

        const o = e.getStartTopoPather(),
        i = t.getEndTopoPather();
        if (!o  ||  !i) return;
        const n = e.clone();
        if (o.index   == =  i.index  &&  o.isAux   == =  i.isAux) {

            const r = [];
            for (const t of e.topoPathers) t  ! ==   o  &&  r.push(t);
            for (const e of t.topoPathers) e  ! ==   i  &&  r.push(e);
            r.push(this.mergeCorniceTopoPather(o, i)),
            n.topoPathers = r
        } else n.topoPathers = [...e.topoPathers,
        ...t.topoPathers];
    return n
}
if (r[0].getStartPt().equals(n[n.length - 1].getEndPt())) {

    const o = e.getStartTopoPather(),
    i = t.getEndTopoPather();
    if (!o  ||  !i) return;
    const n = e.clone();
    if (o.index   == =  i.index  &&  o.isAux   == =  i.isAux) {

        const r = [];
        for (const t of e.topoPathers) t  ! ==   o  &&  r.push(t);
        for (const e of t.topoPathers) e  ! ==   i  &&  r.push(e);
        const a = this.mergeCorniceTopoPather(o, i);
        a  &&  (r.push(a), n.topoPathers = r)
    } else n.topoPathers = [...e.topoPathers,
    ...t.topoPathers];
return n
}
},
mergeBaseboardTopoPather(e, t) {

    if (Math.abs(e.from - t.to) < 1e-6) {

        const o = t.clone();
        return o.to = e.to,
        o
    }
if (Math.abs(e.to - t.from) < 1e-6) {

    const o = e.clone();
    return o.to = t.to,
    o
}
},
mergeCorniceTopoPather(e, t) {

    if (Math.abs(e.from - t.to) < 1e-6) {

        const o = t.clone();
        return t.to = e.to,
        o
    }
if (Math.abs(e.to - t.from) < 1e-6) {

    const o = e.clone();
    return o.to = t.to,
    o
}
},
isAffectFaceMoldingContent(e) {

    return !(!(e  &&  e.host instanceof a.Face)  ||  !this.isAffectBaseboardContent(e)  &&  !this.isAffectCorniceContent(e))
},
isAffectBaseboardContent: e => !!(e instanceof HSCore.Model.Opening  ||  e instanceof HSCore.Model.ParametricOpening  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  e instanceof HSCore.Model.NCustomizedBackgroundWall  ||  e instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof HSCore.Model.NCPBackgroundWallUnit),
isAffectCorniceContent: e => !!(e instanceof HSCore.Model.NCustomizedParametricCeiling  ||  e instanceof HSCore.Model.NCustomizedCeilingModel  ||  e instanceof HSCore.Model.NCustomizedBackgroundWall  ||  e instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof HSCore.Model.NCPBackgroundWallUnit  ||  e instanceof HSCore.Model.NCustomizedBeam  ||  e instanceof HSCore.Model.Opening  ||  e instanceof HSCore.Model.ParametricOpening  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)),
isAffectCoverFacesContent: e => e instanceof HSCore.Model.NCustomizedBackgroundWall  ||  e instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof HSCore.Model.NCPBackgroundWallUnit,
autoConnectFaceMolding(e) {

    this.autoConnectFaceBaseboards(e),
    this.autoConnectFaceCornices(e)
},
autoConnectFaceBaseboards(e, t) {

    const o = e.moldings[i.MoldingTypeEnum.Baseboard];
    if (!o  ||  0   == =  o.length) return;
    if (o.some((e => e.topoPathers.some((e => !(e instanceof s.BaseboardTopoPather)))))) return;
    const n = s.BaseboardTopoPather.calcFaceFloorCurves(e);
    if (!n) return;
    const r = new Map,
    a = [];
    for (const e of o)
    if (e.sweepPath.length > 0)
    for (const t of e.topoPathers) {

        const o = t.getSweepPath();
        o  &&  (r.set(t, e), a.push({

            topoPather: t,
            startParam: n[0].getParamAt(o.getStartPt()),
            endParam: n[0].getParamAt(o.getEndPt())
        }))
}
if (0   == =  a.length) return;
if (1   == =  a.length  &&  t) {

    const i = t.get(o[0].topoPathers[0].index + "");
    return void (i  &&  (i.topoPathers = o[0].topoPathers, e.removeMolding(o[0]), i.assignTo(e), e.addMolding(i)))
}
a.sort(((e, t) => e.startParam - t.startParam));
let l = r.get(a[0].topoPather);
for (let t = 1; t < a.length; ++t) {

    const o = a[t],
    i = r.get(o.topoPather),
    n = o.topoPather.from > 1e-6 ? void 0 : this.mergeBaseboard(l, i);
    n ? (l.isInWall  &&  HSCore.Util.Face.removeHoleForMolding(l), i.isInWall  &&  HSCore.Util.Face.removeHoleForMolding(i), e.removeMolding(l), e.removeMolding(i), l = n, l.assignTo(e), e.addMolding(l)) : l = i
}
const c = e.moldings[i.MoldingTypeEnum.Baseboard];
if (c.forEach((e => {

    e.isInWall  &&  HSCore.Util.Face.makeHoleForMolding(e)
})), !t) return;
const d = [];
c.forEach((o => {

    const i = t.get(o.topoPathers[0].index + "");
    i  &&  o.topoPathers.every((e => t.get(e.index + "")   == =  i))  &&  !d.includes(i.id)  &&  (i.topoPathers = o.topoPathers, e.removeMolding(o), i.assignTo(e), e.addMolding(i), d.push(i.id))
}))
},
autoConnectFaceCornices(e, t) {

    const o = e.moldings[i.MoldingTypeEnum.Cornice];
    o  &&  0  ! ==   o.length  &&  this.autoConnectGivenCornices(o, t)
},
autoConnectGivenCornices(e, t) {

    if (0   == =  e.length) return;
    if (e.some((e => e.topoPathers.some((e => !(e instanceof l.CorniceTopoPather)))))) return;
    const o = e.slice(),
    i = e[0].parent,
    n = l.CorniceTopoPather.calcFaceCeilingCurve(i);
    if (!n) return;
    const r = new Map,
    a = [];
    for (const t of e)
    if (t.sweepPath.length > 0)
    for (const e of t.topoPathers) {

        const o = e.getSweepPath();
        o  &&  (r.set(e, t), a.push({

            topoPather: e,
            startParam: n.getParamAt(o.getStartPt()),
            endParam: n.getParamAt(o.getEndPt())
        }))
}
if (0   == =  a.length) return;
if (1   == =  a.length  &&  t) {

    const o = t.get(e[0].topoPathers[0].index + "");
    return void (o  &&  (o.topoPathers = e[0].topoPathers, i.removeMolding(e[0]), o.assignTo(i), i.addMolding(o)))
}
a.sort(((e, t) => e.startParam - t.startParam));
let s = r.get(a[0].topoPather);
for (let e = 1; e < a.length; ++e) {

    const t = a[e],
    n = r.get(t.topoPather),
    l = t.topoPather.from > 1e-6 ? void 0 : this.mergeCornice(s, n);
    l ? (i.removeMolding(n), i.removeMolding(s), s = l, s.assignTo(i), i.addMolding(s), o.push(s)) : s = n
}
if (!t) return;
const c = o.filter((e => e.parent)),
d = [];
c.forEach((e => {

    const o = t.get(e.topoPathers[0].index + "");
    o  &&  e.topoPathers.every((e => t.get(e.index + "")   == =  o))  &&  !d.includes(o.id)  &&  (o.topoPathers = e.topoPathers, i.removeMolding(e), o.assignTo(i), i.addMolding(o), d.push(o.id))
}))
},
reAddFaceMolding(e) {

    const t = this.reAddFaceBaseboard(e);
    this.autoConnectFaceBaseboards(e, t);
    const o = this.reAddFaceCornice(e);
    this.autoConnectFaceCornices(e, o)
},
reAddFaceBaseboard(e, t) {

    s.BaseboardTopoPather.faceDirty(e);
    const o = e.moldings[i.MoldingTypeEnum.Baseboard];
    if (!o  ||  0   == =  o.length) return;
    const n = [],
    r = new Map;
    o.forEach((e => {

        e.topoPathers.forEach((t => {

            t instanceof s.BaseboardTopoPather  &&  (r.set(t, e), n.push(t))
        }))
}));
const l = o[0].clone(),
c = s.BaseboardTopoPather.calcBaseSweepPath(e);
for (const o of c) {

    const i = this.createBaseboardTopoPather(o);
    let a;
    if (t) l.height < o.zlimit  &&  (a = l.clone(), a.addTopoPather(i)  ||  (a = void 0));
    else {

        const e = n.find((e => e.index   == =  i.index));
        e ? (a = r.get(e).clone(), a.height < o.zlimit  &&  a.addTopoPather(i)  ||  (a = void 0)) : l.height < o.zlimit ? (a = l.clone(), a.addTopoPather(i)  ||  (a = void 0)) : a = void 0
    }
a  &&  a.topoPathers.length > 0  &&  (a.assignTo(e), e.addMolding(a))
}
for (const t of o) e.removeMolding(t);
e.holes = e.holes.filter((e => e.type  ! ==   a.FaceHoleType.MoldingHole)),
e.moldings[i.MoldingTypeEnum.Baseboard].forEach((e => {

    e.isInWall  &&  HSCore.Util.Face.makeHoleForMolding(e)
}));
const d = new Map;
for (const [e, t] of r) d.set(e.index, t);
return d
},
reAddFaceCornice(e, t) {

    const o = e.moldings[i.MoldingTypeEnum.Cornice];
    if (!o  ||  0   == =  o.length) return;
    const n = [],
    r = new Map;
    o.forEach((e => {

        e.topoPathers.forEach((t => {

            t instanceof l.CorniceTopoPather  &&  (r.set(t, e), n.push(t))
        }))
}));
const a = o[0].clone(),
s = l.CorniceTopoPather.calcBaseSweepPath(e);
for (const o of s) {

    const i = this.createCorniceTopoPather(o);
    let s;
    if (t) a.height + a.offset < o.offsetZLimit ? (s = a.clone(), s.addTopoPather(i)  ||  (s = void 0)) : s = void 0;
    else {

        const e = n.find((e => e.index   == =  i.index));
        e ? (s = r.get(e).clone(), s.height + s.offset < o.offsetZLimit  &&  s.addTopoPather(i)  ||  (s = void 0)) : a.height + a.offset < o.offsetZLimit ? (s = a.clone(), s.addTopoPather(i)  ||  (s = void 0)) : s = void 0
    }
s  &&  s.topoPathers.length > 0  &&  (s.assignTo(e), e.addMolding(s))
}
for (const t of o) e.removeMolding(t);
const c = new Map;
for (const [e, t] of r) c.set(e.index, t);
return c
}
};
t.MoldingUtil = c
}
