/**
 * Module: WallJoint
 * Original ID: 59130
 * Exports: WallJoint_IO, WallJointManager, JointPointType, WallLinkInfo, WallJoint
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
t.WallJoint_IO = t.WallJointManager = t.JointPointType = t.WallLinkInfo = t.WallJoint = void 0;
const n = o(55173),
r = o(97842),
a = o(24567),
s = o(65581),
l = o(55256),
c = o(85492),
d = o(48217),
h = o(62372),
u = o(41861);
var g;
! function (e) {

    e.from = "from",
    e.to = "to",
    e.between = "between"
}(g  ||  (g = {
})),
t.JointPointType = g;
class p {

    constructor(e) {

        this.wall = e,
        this._floorplan = HSCore.Doc.getDocManager().activeDocument,
        this.resetPath()
    }
resetPath() {

    this.tr = this.wall.toPoints[0];
    const e = this.wall.toPoints.length;
    this.tl = this.wall.toPoints[e - 1],
    this.fl = this.wall.fromPoints[0];
    const t = this.wall.fromPoints.length;
    this.fr = this.wall.fromPoints[t - 1],
    this.toPath = this.wall.toPaths,
    this.fromPath = this.wall.fromPaths
}
mirror() {

    this.resetPath()
}
get from() {

    return this._floorplan.wallJointManager.getWallFromJoint(this.wall)
}
get to() {

    return this._floorplan.wallJointManager.getWallToJoint(this.wall)
}
get curve() {

    return this.wall.jointCurve
}
get loffset() {

    return this.wall.width / 2
}
get roffset() {

    return this.wall.width / 2
}
}
t.WallLinkInfo = p;
class f extends a.Entity {

    constructor() {

        super(...arguments),
        this._wallJointMap = new Map,
        this._wallLink = new Map
    }
addJoint2Wall(e, t) {

    const o = new Map(this._wallJointMap);
    let i = o.get(e);
    i = i ? new Set(i) : new Set,
    i.add(t),
    o.set(e, i),
    this._wallJointMap = o
}
removeJointFromWall(e, t) {

    const o = new Map(this._wallJointMap);
    let i = o.get(e);
    i  &&  (i = new Set(i), i.delete(t), o.set(e, i), this._wallJointMap = o)
}
removeWall(e) {

    this.removeWallJoints(e);
    const t = new Map(this._wallJointMap);
    t.delete(e),
    this._wallJointMap = t,
    this._wallLink.delete(e)
}
removeWallJoints(e) {

    this.getWallJoints(e).forEach((e => e.destroy()))
}
getWallJoints(e) {

    const t = this._wallJointMap.get(e);
    return t ? Array.from(t) : []
}
getWallFromJoint(e) {

    return this.getWallEndJoint(e, g.from)
}
getWallFromJoints(e) {

    return this.getWallEndJoints(e, g.from)
}
getWallToJoint(e) {

    return this.getWallEndJoint(e, g.to)
}
getWallToJoints(e) {

    return this.getWallEndJoints(e, g.to)
}
getWallEndJoint(e, t, o) {

    let i = this.getWallEndJoints(e, t, o);
    return o  ||  (i = i.filter((e => !(e.type & s.JointType.Tangent)))),
    i[0]
}
getWallEndJoints(e, t, o) {

    const i = this._wallJointMap.get(e);
    if (!i) return [];
    const n = [];
    for (const r of i)
    if (o) {

        if (o.exclude  &&  r.type & o.exclude) continue;
        o.include ? r.type & o.include  &&  r.getWallPointType(e)   == =  t  &&  n.push(r) : r.getWallPointType(e)   == =  t  &&  n.push(r)
    } else r.getWallPointType(e)   == =  t  &&  n.push(r);
return n.sort(((e, t) => e.type  ! ==   t.type ? e.type - t.type : e.order  ! ==   t.order ? e.order - t.order : e.walls[0].width - t.walls[0].width)),
n
}
getWallBetweenJoints(e) {

    const t = this._wallJointMap.get(e);
    if (!t) return [];
    const o = [];
    for (const i of t) i.getWallPointType(e)   == =  g.between  &&  o.push(i);
    return o
}
getWallLink(e) {

    let t = this._wallLink.get(e);
    return t  ||  (t = new p(e), this._wallLink.set(e, t)),
    t
}
clear() {

    this._wallJointMap = new Map,
    this._wallLink.clear()
}
get wallJoints() {

    if (this._wallJointsCache) return this._wallJointsCache;
    const e = new Map;
    for (const [t, o] of this._wallJointMap) {

        const i = {

            from: void 0,
            to: void 0,
            between: []
        };
    for (const e of o) {

        const o = e.getWallPointType(t);
        o  &&  (!i.from  &&  d.JointUtil.isFromPointType(o) ? i.from = e : !i.to  &&  d.JointUtil.isToPointType(o) ? i.to = e : i.between.push(e))
    }
e.set(t, i)
}
return this._wallJointsCache = e,
e
}
get wallJointList() {

    const e = new Set;
    for (const t of this._wallJointMap.values()) t.forEach((t => e.add(t)));
    return [...new Set(e)]
}
doLoad(e, t) {

    for (const o of e) {

        let e = !0;
        if (o)
        for (const i of Object.keys(o.wallInfos)) a.Entity.loadFromDumpById(i, t)  ||  (e = !1);
        else e = !1;
        e ? new y(o.id).load(o, t) : (this._log("加载时：发现非法接头数据", o), u.Logger.console.error("加载时：发现非法接头数据"))
    }
}
doDump(e, t = !0, o = {
}) {

return this.wallJointList.filter((e => !(!e.wallInfos.length  ||  !e.wallInfos.every((e => void 0  ! ==   this.doc.getEntityById(e.wall.id))))  ||  (this._log("保存时：发现非法接头数据", e.wallInfos), u.Logger.console.error("保存时：发现非法接头数据"), !1))).map((i => i.dump(e, t, o)[0]))
}
_log(e, t) {

    h.BuilderUtil.logError("HSCore.WallJointManager", "wallJointDump", e, "wallJointDump", t)
}
isRoot() {

    return !0
}
}
i([(0, r.EntityField)({

        postSet() {

            this._wallJointsCache = void 0, this.dirty()
        }
})], f.prototype, "_wallJointMap", void 0),
t.WallJointManager = f;
class m extends a.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0],
    a = {
    };
for (let t = 0; t < e.wallInfos.length; ++t) a[e.wallInfos[t].wall.id] = e.wallInfos[t].type;
return r.type = e.type,
r.sWall = e.wallInfos[0].wall.id,
r.wallInfos = a,
e.order  &&  (r.od = e.order),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = [],
    n = e => {

        const n = a.Entity.loadFromDumpById(e, o),
        r = t.wallInfos[e];
        i.push({

            wall: n,
            type: r
        })
},
r = (() => {

    let e = t.sWall;
    if (!e)
    for (const o in t.wallInfos)
    if (g.between   == =  t.wallInfos[o]) {

        e = o;
        break
    }
return e
})();
r  &&  n(r);
for (const e in t.wallInfos) e  ! ==   r  &&  n(e);
e._updateWallInfos(i);
const s = {

    type: t.type,
    wallInfos: i,
    order: t.od  ||  0
};
a.Entity_IO.setEntityFields(e, s)
}
}
t.WallJoint_IO = m;
class y extends a.Entity {

    static create(e) {

        const t = new y,
        o = {

            type: e
        };
    return t.setInternalFields(o),
    t
}
constructor(e = "") {

    super(e),
    this.__wallInfos = [],
    this.order = 0
}
get links() {

    return this.walls.map((e => this._doc.wallJointManager.getWallLink(e)))
}
get walls() {

    return this.wallInfos.map((e => e.wall))
}
isRoot() {

    return !0
}
getIO() {

    return m.instance()
}
addWall(e, t) {

    const o = this.wallInfos.slice();
    o.push({

        wall: e,
        type: t
    }),
this.wallInfos = o
}
removeWall(e) {

    const t = this.wallInfos.slice();
    for (let o = 0; o < this.wallInfos.length; ++o)
    if (this.wallInfos[o].wall   == =  e) return t.splice(o, 1),
    void (this.wallInfos = t)
}
getWallPointType(e) {

    for (let t = 0; t < this.wallInfos.length; ++t)
    if (this.wallInfos[t].wall   == =  e) return this.wallInfos[t].type
}
getLinkWallInfo(e) {

    return this.wallInfos.find((t => t.wall  ! ==   e))
}
_updateWallInfos(e) {

    const t = this.walls.slice(),
    o = e.map((e => e.wall));
    for (let t = 0; t < e.length; ++t) {

        const o = e[t];
        this._doc.wallJointManager.addJoint2Wall(o.wall, this)
    }
t.filter((e => !o.includes(e))).forEach((e => {

    this._doc.wallJointManager.removeJointFromWall(e, this)
}))
}
updateWallInfos(e) {

    this._updateWallInfos(e),
    this.__wallInfos = e
}
destroy() {

    for (const e of this.walls) this._doc.wallJointManager.removeJointFromWall(e, this);
    this.transact("", n.EntityTransactionType.Deletion)
}
get point() {

    if (this.walls.length < 2  ||  this.type & s.JointType.Tangent) return;
    const e = (e, t) => {

        const o = this.getWallPointType(t);
        if (o  &&  o  ! ==   g.between) {

            const i = d.JointUtil.isFromPointType(o) ? t.curve.getStartPt() : t.curve.getEndPt();
            e.sort(((e, t) => e.point.distanceTo(i) - t.point.distanceTo(i)))
        }
},
t = this.walls[0],
o = this.walls[1],
i = l.MathAlg.CalculateIntersect.curve2ds(c.TgWallUtil.extendCurve(t.curve), c.TgWallUtil.extendCurve(o.curve));
return e(i, t),
e(i, o),
i[0]  &&  i[0].point
}
}
i([(0, r.EntityField)()], y.prototype, "type", void 0),
i([(0, r.EntityField)({

        partialSet(e) {

            this.updateWallInfos(e)
        }
})], y.prototype, "wallInfos", void 0),
i([(0, r.EntityField)()], y.prototype, "order", void 0),
t.WallJoint = y
}
