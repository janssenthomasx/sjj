/**
 * Module: JointUtil
 * Original ID: 48217
 * Exports: JointUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.JointUtil = void 0;
const i = o(65581),
n = o(41464),
r = o(59130),
a = o(55256),
s = o(85492),
l = o(41861);
class c {

    static createDIYJoints(e, t = new Map) {

        const o = (e, t) => {

            e.filter((e => e.userData.tag   == =  t)).forEach(((e, t) => {

                e.userData.index = t
            }))
    },
i = e => {

    o(e, n.WallFaceType.left),
    o(e, n.WallFaceType.right),
    o(e, n.WallFaceType.front),
    o(e, n.WallFaceType.back)
};
e.forEach((e => {

    e.size < 2  ||  c.createDIYJoint(e)
}));
for (const [e, o] of t) i(o),
e.path = o
}
static createDIYJoint(e) {

    const t = r.WallJoint.create(i.JointType.DIYJoint),
    o = [];
    for (const [t, i] of e) o.push({

        wall: t,
        type: i
    });
t.wallInfos = o
}
static _convertDIYTypeToXTypeJoints(e) {

    const t = [];
    for (const o of e) o.type   == =  i.JointType.DIYJoint  &&  (o.type = i.JointType.XMiter),
    o.type   == =  i.JointType.XMiter  &&  t.push(o);
    return t
}
static convertDIYTypeToXTypeJoints(e) {

    const t = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
    o = (e => {

        const o = new Set;
        for (const i of e) t.getWallJoints(i).forEach((e => o.add(e)));
        return [...o]
    })(e);
return c._convertDIYTypeToXTypeJoints(o)
}
static convertJointShape(e, t, o) {

    return c.convertToLShape(e, t, o)  ||  c.convertToTShape(e, t)
}
static convertToLShape(e, t, o) {

    const i = (new Date).getTime(),
    n = c.convertTShapeToLShape(e, t, o)  ||  c.convertLShapeToLShape(e, t);
    if (n) {

        const e = (new Date).getTime() - i;
        l.Logger.console.log(`convertToLShape used ${
            e
        }ms`)
}
return n
}
static convertToTShape(e, t) {

    const o = (new Date).getTime(),
    i = c.convertLShapeToTShape(e, t);
    if (i) {

        const e = (new Date).getTime() - o;
        l.Logger.console.log(`convertToTShape used ${
            e
        }ms`)
}
return i
}
static convertLShapeToTShape(e, t) {

    const o = o => {

        var l;
        if (!o  ||  !c.isLShapedJoint(o)) return;
        const d = c.getPointLinkedWalls(e, t).length;
        if (d < 3) return;
        const h = o.getLinkWallInfo(e);
        if (!h) return;
        const {

            wall: u,
            type: g
        } = h;
    if (g   == =  r.JointPointType.between) return;
    const p = c.getWallInfo(u),
    f = c.getWallInfo(e),
    m = !!c.isFromPointType(g),
    y = !!c.isFromPointType(t),
    _ = i.DDBuilder.genJointInfo(p, f, m, y);
    if (!(_.type & i.AllTJoint)  ||  _.type & i.AllLJoint) return;
    const C = c._convertLShapeToTShape(o, u, _.type);
    if (C) {

        for (const t of a) {

            if (t   == =  o) continue;
            const i = null   == =  (l = t.getLinkWallInfo(e))  ||  void 0   == =  l ? void 0 : l.wall;
            if (!i) continue;
            const n = s.TgWallUtil.getTangentJoint(u, i);
            if (n) {

                const e = n.getWallPointType(i),
                o = g   == =  r.JointPointType.from ? u.fromCurve : u.toCurve;
                return s.TgWallUtil.updateTangentWalls(u, g, o),
                s.TgWallUtil.updateTangentWalls(i, e, o),
                t.destroy(),
                {

                    convertedJoint: C
                }
        }
}
if (3   == =  d) {

    const e = n.getWallEndJoints(u, g).find((e => e  ! ==   o));
    e  &&  c._convertLShapeToLShape(e)
}
return {

    convertedJoint: C
}
}
},
n = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
a = n.getWallEndJoints(e, t);
let l;
for (const e of a) l = o(e);
return l
}
static convertTShapeToLShape(e, t, o, n = !1) {

    const s = HSCore.Doc.getDocManager().activeDocument.wallJointManager.getWallEndJoint(e, t);
    if (!s  ||  !c.isTShapedJoint(s)) return;
    const l = s.getLinkWallInfo(e);
    if (!l) return;
    const {

        wall: d
    } = l,
h = c.getWallInfo(d),
u = c.getWallInfo(e),
g = !!c.isFromPointType(t);
let p,
f = !1;
const m = o ? o   == =  r.JointPointType.from ? [!0] : [!1] : [!0,
    !1];
let y;
for (const e of m) {

    const t = i.DDBuilder.genJointInfo(h, u, e, g);
    let o = !n  &&  t.type   == =  i.JointType.Null;
    if (y = o ? c.getDefaultLType() : t.type, f = !!(y & i.AllLJoint), f) {

        if (o) {

            const t = c.getJointPoint(h, u, e);
            if (!t) continue;
            const i = h.curve.getStartPt(),
            n = h.curve.getEndPt();
            if (o = a.MathUtil.isNearlySmaller(i.distanceTo(t), n.distanceTo(t)) ? e : !e, !o) continue
        }
    p = c.getEndPointType(e);
    break
}
}
const _ = p ? c.getPointLinkedWalls(d, p).length : 0;
if (!f  ||  !p  ||  _ > 2) return;
const C = c._convertTShapeToLShape(s, p, y);
return C ? {

    convertedJoint: C
} : void 0
}
static convertTangentShapeToLShape(e, t, o = !1) {

    const n = (new Date).getTime(),
    a = HSCore.Doc.getDocManager().activeDocument.wallJointManager.getWallEndJoint(e, t, {

        include: i.JointType.Tangent
    });
if (!a) return;
const d = (n => {

    if (!(n.type & i.JointType.Tangent)) return;
    if (s.TgWallUtil.isTangentWalls(n.walls[0], n.walls[1])) return;
    const a = n.getLinkWallInfo(e);
    if (!a) return;
    const {

        wall: l,
        type: d
    } = a;
if (d   == =  r.JointPointType.between) return;
const h = !!c.isFromPointType(d),
u = c.getWallInfo(l),
g = c.getWallInfo(e),
p = !!c.isFromPointType(t),
f = i.DDBuilder.genJointInfo(u, g, h, p),
m = o  ||  f.type  ! ==   i.JointType.Null ? f.type : c.getDefaultLType();
if (!(m & i.AllLJoint)) return;
const y = c._convertTangentShapeToLShape(n, m);
return y  ||  n.destroy(), y ? {

    convertedJoint: y
} : void 0
})(a);
if (d) {

    const e = (new Date).getTime() - n;
    l.Logger.console.log(`convertTangentShapeToLShape used ${
        e
    }ms`)
}
return d
}
static convertLShapeToTangentShape(e, t) {

    const o = e => {

        if (!c.isLShapedJoint(e)  ||  2  ! ==   e.walls.length) return;
        if (!s.TgWallUtil.isTangentWalls(e.walls[0], e.walls[1])) return;
        const t = c._convertLShapeToTangentShape(e);
        return t ? {

            convertedJoint: t
        } : void 0
},
i = HSCore.Doc.getDocManager().activeDocument.wallJointManager.getWallEndJoints(e, t);
let n;
const r = (new Date).getTime();
for (const e of i) n = o(e);
if (n) {

    const e = (new Date).getTime() - r;
    l.Logger.console.log(`convertLShapeToTangentShape used ${
        e
    }ms`)
}
return n
}
static convertLShapeToLShape(e, t) {

    const o = o => {

        if (!o  ||  !c.isLShapedJoint(o)) return;
        if (3  ! ==   c.getPointLinkedWalls(e, t).length) return;
        if (2   == =  a.length  &&  !a.some((e => e.type & i.JointType.Tangent))) return;
        const s = o.getLinkWallInfo(e);
        if (!s) return;
        const {

            wall: l,
            type: d
        } = s;
    if (d   == =  r.JointPointType.between) return;
    const h = !!c.isFromPointType(d),
    u = c.getWallInfo(l),
    g = c.getWallInfo(e),
    p = !!c.isFromPointType(t);
    let f = !1;
    const m = i.DDBuilder.genJointInfo(u, g, h, p),
    y = m.type   == =  i.JointType.Null ? c.getDefaultLType() : m.type;
    if (f = !(!(y & i.AllLJoint)  ||  y & i.AllTJoint), !f) return;
    const _ = c._convertLShapeToLShape(o, y),
    C = n.getWallEndJoints(l, d).find((e => e  ! ==   o));
    return C  &&  c._convertLShapeToTShape(C, l),
    _ ? {

        convertedJoint: _
    } : void 0
},
n = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
a = n.getWallEndJoints(e, t);
let s;
for (const e of a) s = o(e);
return s
}
static _convertLShapeToLShape(e, t) {

    if (c.isLShapedJoint(e)) return c.convertEndTTypeToLType(e, t)
}
static _convertTangentShapeToLShape(e, t) {

    if (e.type & i.JointType.Tangent) return c.convertTangentTypeToLType(e, t)
}
static _convertLShapeToTangentShape(e) {

    if (c.isLShapedJoint(e)) return c.convertLTypeToTangentType(e),
    e
}
static _convertLShapeToTShape(e, t, o) {

    if (c.isLShapedJoint(e)) return c.convertLTypeToBetweenTType(e, t, o)  ||  c.convertEndTTypeToBetweenTType(e, t, o)
}
static _convertTShapeToLShape(e, t, o) {

    if (c.isTShapedJoint(e)) return c.convertBetweenTTypeToLType(e, t, o)  ||  c.convertBetweenTTypeToEndTType(e, t)
}
static convertLTypeToBetweenTType(e, t, o = c.getDefaultTType()) {

    if (!(e.type & i.AllLJoint)) return;
    const n = e.getLinkWallInfo(t);
    return e.type = c.getTType(o),
    e.wallInfos = [{

            type: r.JointPointType.between,
            wall: t
        },
    n],
e
}
static convertEndTTypeToBetweenTType(e, t, o = c.getDefaultTType()) {

    if (!c.isLShapedTJoint(e)) return;
    const i = e.getLinkWallInfo(t);
    return e.type = c.getTType(o),
    e.wallInfos = [{

            type: r.JointPointType.between,
            wall: t
        },
    i],
e
}
static convertBetweenTTypeToLType(e, t, o = c.getDefaultLType()) {

    const {

        wall: i,
        type: n
    } = c.getSubjectWallInfo(e);
if (n  ! ==   r.JointPointType.between) return;
if (HSCore.Doc.getDocManager().activeDocument.wallJointManager.getWallEndJoints(i, t).length > 0) return;
const a = e.getLinkWallInfo(i);
return a ? (e.type = c.getLType(o), e.wallInfos = [{

        wall: i,
        type: t
    }, a], e) : void 0
}
static convertBetweenTTypeToEndTType(e, t, o = c.getDefaultTType()) {

    const {

        wall: i,
        type: n
    } = c.getSubjectWallInfo(e);
if (n  ! ==   r.JointPointType.between) return;
const a = e.getLinkWallInfo(i);
return a ? (e.type = c.getTType(o), e.wallInfos = [{

        wall: i,
        type: t
    }, a], e) : void 0
}
static convertEndTTypeToLType(e, t = c.getDefaultLType()) {

    if (c.isLShapedTJoint(e)) return e.type = c.getLType(t),
    e
}
static convertTangentTypeToLType(e, t = c.getDefaultLType()) {

    if (!(e.type & i.JointType.Tangent)) return;
    const o = HSCore.Doc.getDocManager().activeDocument.wallJointManager;
    for (const t of e.wallInfos)
    if (o.getWallEndJoints(t.wall, t.type, {

        exclude: i.JointType.Tangent
    }).length > 0) return;
return e.type = c.getLType(t),
l.Logger.console.log("convertTangentTypeToLType successfully"),
e
}
static convertLTypeToTangentType(e) {

    if (e.type & i.AllLJoint) return e.type = i.JointType.Tangent,
    l.Logger.console.log("convertLTypeToTangentType successfully"),
    e
}
static isFromPointType(e) {

    return e   == =  r.JointPointType.from
}
static isToPointType(e) {

    return e   == =  r.JointPointType.to
}
static getEndPointType(e) {

    return e ? r.JointPointType.from : r.JointPointType.to
}
static isLShapedJoint(e) {

    return !(c.isTShapedJoint(e)  ||  e.type & i.JointType.Tangent)
}
static isTShapedJoint(e) {

    return e.type & i.AllTJoint  &&  e.wallInfos.find((e => [r.JointPointType.between].includes(e.type)))
}
static isLShapedTJoint(e) {

    return e.type & i.AllTJoint  &&  !c.isTShapedJoint(e)
}
static getSubjectWallInfo(e) {

    if (c.isTShapedJoint(e)) {

        const t = e.wallInfos.find((e => e.type   == =  r.JointPointType.between));
        if (t) return t
    }
return e.wallInfos[0]
}
static getPointLinkedJoints(e, t) {

    const o = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
    i = [];
    return e.forEach((e => {

        (t ? o.getWallEndJoints(e, t) : o.getWallJoints(e)).forEach((t => {

            i.includes(t)  ||  i.push(t);
            const n = t.wallInfos.find((t => t.wall  ! ==   e));
            if (n) {

                const {

                    wall: e,
                    type: t
                } = n;
            t  ! ==   r.JointPointType.from  &&  t  ! ==   r.JointPointType.to  ||  o.getWallEndJoints(e, t).forEach((e => {

                i.includes(e)  ||  i.push(e)
            }))
    }
}))
})),
i
}
static getPointLinkedWalls(e, t) {

    const o = [],
    n = [],
    a = t => {

        for (const l of t) {

            if (n.includes(l)) continue;
            n.push(l),
            o.push(...l.walls);
            const t = l.getLinkWallInfo(e);
            if (!t  ||  t.type   == =  r.JointPointType.between) continue;
            const c = s.getWallEndJoints(t.wall, t.type, {

                exclude: i.JointType.Tangent
            });
        a(c)
    }
},
s = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
l = s.getWallEndJoints(e, t, {

    exclude: i.JointType.Tangent
});
return a(l),
[...new Set(o)]
}
static getJointPoint(e, t, o, n = 1 / 0) {

    const r = i.DDBuilder.curveInter(e.curve, t.curve);
    let a = 1 / 0,
    s = -1;
    for (let e = 0; e < r.length; ++e) {

        const i = r[e].distanceTo(o ? t.curve.getStartPt() : t.curve.getEndPt());
        i > a  ||  (s = e, a = i)
    }
if (!(s < 0  ||  a > n)) return r[s]
}
static convertLUncrossToLCross(e) {

    e.forEach((e => {

        e.type & i.JointType.LUncross  &&  (e.type = e.type ^ i.JointType.LUncross | i.JointType.LCross)
    }))
}
static convertLCrossToLUncross(e) {

    e.forEach((e => {

        e.type & i.JointType.LCross  &&  (e.type = e.type ^ i.JointType.LCross | i.JointType.LUncross)
    }))
}
static convertTUncrossToTCross(e) {

    e.forEach((e => {

        e.type & i.JointType.TUncross  &&  (e.type = e.type ^ i.JointType.TUncross | i.JointType.TCross)
    }))
}
static convertTCrossToTUncross(e) {

    e.forEach((e => {

        e.type & i.JointType.TCross  &&  (e.type = e.type ^ i.JointType.TCross | i.JointType.TUncross)
    }))
}
static convertCrossToUncross(e) {

    e.forEach((e => {

        e.type & i.JointType.LCross ? e.type = e.type ^ i.JointType.LCross | i.JointType.LUncross : e.type & i.JointType.TCross  &&  (e.type = e.type ^ i.JointType.TCross | i.JointType.TUncross)
    }))
}
static convertUnCrossToCross(e) {

    e.forEach((e => {

        e.type & i.JointType.LUncross ? e.type = e.type ^ i.JointType.LUncross | i.JointType.LCross : e.type & i.JointType.TUncross  &&  (e.type = e.type ^ i.JointType.TUncross | i.JointType.TCross)
    }))
}
static getWallInfo(e) {

    return {

        wall: e,
        curve: e.jointCurve,
        width: e.width,
        leftCurve: e.leftCurve.reversed(),
        rightCurve: e.rightCurve
    }
}
static getDefaultLType() {

    return i.JointType.LCross | i.JointType.LMiter
}
static getLType(e) {

    let t = e & i.AllLJoint;
    return t ? (t & i.JointType.LUncross  &&  (t = t ^ i.JointType.LUncross | i.JointType.LCross), t) : e
}
static getDefaultTType() {

    return i.JointType.TCross
}
static getTType(e) {

    let t = e & i.AllTJoint;
    return t ? (t & i.JointType.TUncross  &&  (t = t ^ i.JointType.TUncross | i.JointType.TCross), t) : e
}
static isLType(e) {

    return e & (i.JointType.LCross | i.JointType.LUncross | i.JointType.LMiter)
}
static isTType(e) {

    return e & (i.JointType.TCross | i.JointType.TUncross)
}
static covertJointsForArcSwitch(e) {

    const t = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
    o = t.getWallJoints(e),
    n = e.isArcWall();
    o.forEach((o => {

        if (n) {

            if (o.type & i.JointType.Tangent) {

                let e = !0;
                for (const n of o.wallInfos)
                if (t.getWallEndJoints(n.wall, n.type, {

                    include: i.AllLJoint
                }).length > 0) {

                e = !1;
                break
            }
        o.type = e ? c.getDefaultLType() : c.getDefaultTType()
    }
} else {

const t = o.walls.find((t => t  ! ==   e));
t  &&  s.TgWallUtil.isTangentWalls(e, t)  &&  (o.type = i.JointType.Tangent)
}
}))
}
static isValidProcessJoint(e) {

    if (e.type & i.JointType.Tangent) return !1;
    if (!(e.type & i.AllTJoint)) return !0;
    const t = e.links[1];
    return !!t  &&  (t.from   == =  e  ||  t.to   == =  e)
}
}
t.JointUtil = c
}
