/**
 * Module: Cornice
 * Original ID: 36643
 * Exports: Cornice_IO, Cornice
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
t.Cornice_IO = t.Cornice = void 0;
const n = o(8302),
r = o(14502),
a = o(24567),
s = o(97842),
l = o(55256),
c = o(33696),
d = o(30239),
h = o(34256),
u = o(41861);
class g extends n.WallMolding_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.topoPathers = [],
    e.topoPathers.map((e => {

        r.topoPathers.push(e.dump())
    })),
r.offset = e.offset,
r.autoFit = e.autoFit,
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o),
    e.topoPathers = t.topoPathers ? t.topoPathers.reduce(((e, t) => {

        let i;
        if (HSCore.Util.Version.isEarlierThan(o.version, "1.3")) {

            const e = a.Entity.loadFromDumpById(t.hostFaceId, o);
            i = new h.CorniceTopoPatherV120(e, parseInt(t.index), t.isAux, t.from, t.to)
        } else if (t.curve) {

        const e = l.Loader.load(t.curve);
        i = new c.CorniceTopoPather(t.index, t.isAux, t.from, t.to, e)
    }
return i  &&  e.push(i), e
}), []) : [],
e.offset = t.offset,
e.autoFit = t.autoFit
}
}
t.Cornice_IO = g;
class p extends n.WallMolding {

    constructor(e = "", t) {

        super(e, t),
        this.type = r.MoldingTypeEnum.Cornice,
        this.topoPathers = [],
        this.offset = 0,
        this.autoFit = !0
    }
clone() {

    const e = new p;
    return e._copyFrom(this),
    e
}
_copyFrom(e) {

    super._copyFrom(e),
    this.offset = e.offset,
    this.autoFit = e.autoFit
}
getIO() {

    return g.instance()
}
isSameMolding(e) {

    return super.isSameMolding(e)
}
getStartTopoPather() {

    const e = this.sweepPath[0];
    for (const t of this.topoPathers) {

        const o = t.getSweepPath();
        if (o  &&  (this.offset  &&  o.transform(l.Matrix4.makeTranslate({

            x: 0,
            y: 0,
            z: -this.offset
        })), o.getStartPt().equals(e.getStartPt())  &&  o.getEndPt().equals(e.getEndPt()))) return t
}
}
getEndTopoPather() {

    const e = this.sweepPath[this.sweepPath.length - 1];
    for (const t of this.topoPathers) {

        const o = t.getSweepPath();
        if (o  &&  (this.offset  &&  o.transform(l.Matrix4.makeTranslate({

            x: 0,
            y: 0,
            z: -this.offset
        })), o.getStartPt().equals(e.getStartPt())  &&  o.getEndPt().equals(e.getEndPt()))) return t
}
}
split(e) {

    if (0   == =  this.topoPathers.length) return u.Logger.console.assert(!1, "所切割的踢脚线不合理，不存在扫掠路径!"),
    [];
    Math.abs(this.offset) > 1e-4  &&  (e = new l.Vector3(e).transformed(l.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: this.offset
    })));
const t = this.sweepPath,
o = [
    []
];
for (const i of t) {

    const t = i.getStartParam(),
    n = i.getEndParam(),
    r = i.getParamAt(e),
    a = this.topoPathers.find((e => {

        const t = e.getSweepPath();
        return Math.abs(this.offset) > 1e-4  &&  (null  ==  t  ||  t.transform(l.Matrix4.makeTranslate({

            x: 0,
            y: 0,
            z: -this.offset
        }))), t  &&  t.getStartPt().equals(i.getStartPt())  &&  t.getEndPt().equals(i.getEndPt())
}));
if (t - r < 1e-6  &&  n - r > 1e-6) {

    const t = a.splitByPoints([e]);
    2   == =  t.length ? (o[o.length - 1].push(t[0]), o.push([]), o[o.length - 1].push(t[1])) : (u.Logger.console.assert(!1, "切割踢脚线：切割段数不等于2，不太合理！"), o[o.length - 1].push(a))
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

    if (!e.getSweepPath()) return u.Logger.console.assert(!1, "踢脚线：添加的路径为空！"),
    !1;
    if (0   == =  this.topoPathers.length) return this.topoPathers.push(e),
    !0;
    const t = [...this.topoPathers,
        e].map((e => e.getSweepPath())).filter((e => !!e));
    return this.sortpaths(t).length > 1 ? (u.Logger.console.assert(!1, "踢脚线：新添加的路径不连续！"), !1) : (this.topoPathers.push(e), this.topoPathers = [...this.topoPathers], !0)
}
get sweepPath() {

    return this.doc.relationshipManager.getSweepPathRelation().getData(this)  ||  this.calcSweepPath()
}
calcSweepPath() {

    if (!this.topoPathers.length) return [];
    const e = this.topoPathers.map((e => e.getSweepPath())).filter((e => !!e));
    if (!e.length) return u.Logger.console.assert(!1, "扫掠路径为空!"),
    [];
    const t = this.sortpaths(e).flat();
    return Math.abs(this.offset) > 1e-6  &&  t.forEach((e => e.transform(l.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -this.offset
    })))),
t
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
        if (i[0].curve  ! ==   e.curve  &&  new l.Vector2(i[0].start).equals(e.end)) {

            i.unshift(e),
            n = !0;
            break
        }
} while (n);
do {

    n = !1;
    for (const e of t)
    if (i[i.length - 1].curve  ! ==   e.curve  &&  new l.Vector2(i[i.length - 1].end).equals(e.start)) {

        i.push(e),
        n = !0;
        break
    }
} while (n);
o.push(i)
}
return o.map((e => e.map((e => e.curve))))
}
onFieldChanged(e, t, o) {

    "offset"   == =  e  &&  this.dirtyGeometry(),
    super.onFieldChanged(e, t, o)
}
}
i([(0, s.EntityField)()], p.prototype, "topoPathers", void 0),
i([(0, s.EntityField)()], p.prototype, "offset", void 0),
i([(0, s.EntityField)()], p.prototype, "autoFit", void 0),
t.Cornice = p,
a.Entity.registerClass(HSConstants.ModelClass.NgCornice, p),
d.SweepPathRelationHandlers.registerHandler(HSConstants.ModelClass.NgCornice, (e => e.calcSweepPath()))
}
