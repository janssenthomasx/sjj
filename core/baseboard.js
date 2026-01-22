/**
 * Module: Baseboard
 * Original ID: 83549
 * Exports: Baseboard_IO, Baseboard
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Baseboard_IO = t.Baseboard = void 0;
const n = o(8302),
r = o(14502),
a = o(24567),
s = o(55256),
l = o(97842),
c = o(4958),
d = o(82625),
h = o(30239),
u = o(98182),
g = o(41861);
class p extends n.WallMolding_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.offset = e.offset,
    r.topoPathers = [],
    e.topoPathers.map((e => {

        r.topoPathers.push(e.dump())
    })),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.offset = t.offset,
    i.topoPathers = t.topoPathers ? t.topoPathers.reduce(((e, t) => {

        let i;
        if (HSCore.Util.Version.isEarlierThan(o.version, "1.3")) {

            const e = a.Entity.loadFromDumpById(t.hostFaceId, o),
            n = t.openingId ? a.Entity.loadFromDumpById(t.openingId, o) : void 0;
            i = new u.BaseboardTopoPatherV120(e, parseInt(t.index), t.isAux, t.from, t.to, n)
        } else if (t.curve) {

        const e = s.Loader.load(t.curve);
        i = new c.BaseboardTopoPather(t.index, t.isAux, t.from, t.to, e)
    }
return i  &&  e.push(i), e
}), []) : []
}
}
t.Baseboard_IO = p;
class f extends n.WallMolding {

    constructor(e = "", t) {

        super(e, t),
        this.type = r.MoldingTypeEnum.Baseboard,
        this.offset = 0,
        this.topoPathers = []
    }
getStartTopoPather() {

    const e = this.calcSweepPath(!1)[0];
    for (const t of this.topoPathers) {

        const o = t.getSweepPath();
        if (o  &&  o.getStartPt().equals(e.getStartPt())  &&  o.getEndPt().equals(e.getEndPt())) return t
    }
}
getEndTopoPather() {

    const e = this.calcSweepPath(!1),
    t = e[e.length - 1];
    for (const e of this.topoPathers) {

        const o = e.getSweepPath();
        if (o  &&  o.getStartPt().equals(t.getStartPt())  &&  o.getEndPt().equals(t.getEndPt())) return e
    }
}
split(e) {

    if (0   == =  this.topoPathers.length) return g.Logger.console.assert(!1, "所切割的踢脚线不合理，不存在扫掠路径!"),
    [];
    const t = this.calcSweepPath(!1),
    o = [
        []
    ];
for (const i of t) {

    const t = i.getStartParam(),
    n = i.getEndParam(),
    r = i.getParamAt(e),
    a = this.topoPathers.find((e => {

        const t = e.getSweepPath();
        return t  &&  t.getStartPt().equals(i.getStartPt())  &&  t.getEndPt().equals(i.getEndPt())
    }));
if (t - r < 1e-6  &&  n - r > 1e-6) {

    const t = a.splitByPoints([e]);
    2   == =  t.length ? (o[o.length - 1].push(t[0]), o.push([]), o[o.length - 1].push(t[1])) : (g.Logger.console.assert(!1, "切割踢脚线：切割段数不等于2，不太合理！"), o[o.length - 1].push(a))
} else o[o.length - 1].push(a)
}
const i = [];
for (const e of o) {

    const t = this.clone();
    t.topoPathers = e,
    i.push(t)
}
return i
}
addTopoPather(e) {

    if (!e.getSweepPath()) return g.Logger.console.assert(!1, "踢脚线：添加的路径为空！"),
    !1;
    if (0   == =  this.topoPathers.length) return this.topoPathers.push(e),
    !0;
    const t = [...this.topoPathers,
        e].map((e => e.getSweepPath())).filter((e => !!e));
    return this.sortpaths(t).length > 1 ? (g.Logger.console.assert(!1, "踢脚线：新添加的路径不连续！"), !1) : (this.topoPathers.push(e), this.topoPathers = [...this.topoPathers], !0)
}
getIO() {

    return p.instance()
}
get sweepPath() {

    return this.doc.relationshipManager.getSweepPathRelation().getData(this)  ||  this.calcSweepPath(!0)
}
get isInWall() {

    return Math.abs(this.offset) > 1e-6
}
calcSweepPath(e = !0) {

    if (!this.topoPathers.length) return [];
    const t = this.topoPathers.map((e => e.getSweepPath())).filter((e => !!e));
    if (!t.length) return g.Logger.console.assert(!1, "扫掠路径为空!"),
    [];
    const o = this.sortpaths(t).flat();
    if (!o.length) return g.Logger.console.assert(!1, "扫掠路径为空!"),
    [];
    if (!e  ||  !this.offset  ||  Math.abs(this.offset) < 1e-6) return o;
    const i = this.getConnectedPath(o),
    n = i.filter((e => e.userData));
    return s.MathAlg.Offset.offsetCurve3dList(i, this.offset, s.Vector3.Z()).curveList.filter((e => n.every((t => {

        if (e instanceof s.Line3d  &&  t instanceof s.Line3d) {

            if (e.getDirection().isParallel(t.getDirection())  &&  Math.abs(s.MathAlg.CalculateDistance.curve3dToCurve3d(e, t) - Math.abs(this.offset)) < 1e-6) return !1
        } else if (e instanceof s.Arc3d  &&  t instanceof s.Arc3d  &&  e.getCenter().equals(t.getCenter())) return !1;
    return !0
}))))
}
getConnectedPath(e) {

    if (0   == =  this.topoPathers.length  ||  0   == =  e.length) return e;
    const t = this.parent,
    o = t.roomInfos.map((e => e.faces)).flat().filter((e => e  ! ==   t)).filter((e => {

        var t;
        return (null   == =  (t = e.moldings[r.MoldingTypeEnum.Baseboard])  ||  void 0   == =  t ? void 0 : t.length) > 0
    })).map((e => {

    const t = e.wirePath.outer.find((e => Math.abs(e.getStartPt().z) < 1e-6  &&  Math.abs(e.getEndPt().z) < 1e-6));
    return t.userData = {

        face: e
    }, t
}));
let i = !1,
n = !1;
for (const t of o) {

    const o = t.clone();
    o.userData = t.userData,
    i  ||  !t.getEndPt().equals(e[0].getStartPt())  ||  s.MathAlg.Overlap.curve3dsColinear(t, e[0]) ? i  ||  !t.getStartPt().equals(e[0].getStartPt())  ||  s.MathAlg.Overlap.curve3dsColinear(t, e[0])  ||  (e.unshift(o.reverse()), i = !0) : (e.unshift(o), i = !0);
    const r = t.clone();
    r.userData = t.userData,
    n  ||  !t.getStartPt().equals(e[e.length - 1].getEndPt())  ||  s.MathAlg.Overlap.curve3dsColinear(t, e[e.length - 1]) ? n  ||  !t.getEndPt().equals(e[e.length - 1].getEndPt())  ||  s.MathAlg.Overlap.curve3dsColinear(t, e[e.length - 1])  ||  (r.reverse(), e.push(r), n = !0) : (e.push(r), n = !0)
}
return e
}
sortpaths(e) {

    const t = [];
    for (const o of e) {

        const e = o.getStartPt(),
        i = o.getEndPt();
        t.push({

            start: e,
            end: i,
            curve: o
        })
}
const o = [];
for (const e of t) {

    const i = [];
    if (o.flat().includes(e)) continue;
    i.push(e);
    let n = !1;
    do {

        n = !1;
        for (const e of t)
        if (i[0].curve  ! ==   e.curve  &&  i[0].start.equals(e.end)) {

            i.unshift(e),
            n = !0;
            break
        }
} while (n);
do {

    n = !1;
    for (const e of t)
    if (i[i.length - 1].curve  ! ==   e.curve  &&  i[i.length - 1].end.equals(e.start)) {

        i.push(e),
        n = !0;
        break
    }
} while (n);
o.push(i)
}
return o.map((e => e.map((e => e.curve))))
}
existCheck() {

    return !(0   == =  this.calcSweepPath(!1).length  &&  this.parent instanceof d.Face)
}
clone() {

    const e = new f;
    return e._copyFrom(this),
    this.offset  &&  (e.offset = this.offset),
    e
}
}
i([(0, l.EntityField)()], f.prototype, "offset", void 0),
i([(0, l.EntityField)()], f.prototype, "topoPathers", void 0),
t.Baseboard = f,
a.Entity.registerClass(HSConstants.ModelClass.NgBaseboard, f),
h.SweepPathRelationHandlers.registerHandler(HSConstants.ModelClass.NgBaseboard, (e => e.calcSweepPath(!0)))
}
