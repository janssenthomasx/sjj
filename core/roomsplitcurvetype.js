/**
 * Module: RoomSplitCurveType
 * Original ID: 21156
 * Exports: RoomExtrudeType, RoomRegion, RoomSplitCurveType
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomExtrudeType = t.RoomRegion = t.RoomSplitCurveType = void 0;
const i = o(99827),
n = o(74386),
r = o(55256),
a = o(88992);
var s,
l;
! function (e) {

    e.Bottom = "bottom",
    e.Top = "top",
    e.Side = "side"
}(s  ||  (s = {
})),
t.RoomExtrudeType = s,
function (e) {

    e[e.Deprecated = 0] = "Deprecated",
    e[e.Space = 1] = "Space",
    e[e.Slab = 2] = "Slab"
}(l = t.RoomSplitCurveType  ||  (t.RoomSplitCurveType = {
}));
class c extends i.Region {

    constructor(e, t) {

        super(e),
        this._layer = t,
        this.faceIds = [],
        this.splitCurves = []
    }
static create(e, t, o, i) {

    const n = new c(e, o);
    return n.coEdgePath = t,
    n.linkWallIds = i,
    n
}
get roomSplitCurves() {

    return this.splitCurves.filter((e => e.type  ! ==   l.Deprecated))
}
extrudeBody() {

    const e = this._layer.slabThickness;
    super.extrudeBody(-e, 0);
    const t = [this.coEdgePath.outer].concat(this.coEdgePath.holes);
    this.shellWrapper.sideFaces.forEach(((e, o) => e.forEach(((e, i) => {

        const r = this._getCoEdge(t[o][i].id),
        a = new n.RoomTopoFace(e, r.topoName.clone(), this.linkWallIds);
        this.topoFaces.push(a)
    }))))
}
getCoEdgeTopoName(e) {

    if (!e) return;
    const t = [this.coEdgePath.outer].concat(this.coEdgePath.holes);
    for (let o = 0; o < t.length; o++)
    for (let i = 0; i < t[o].length; i++)
    if (t[o][i].topoName.id   == =  e) return t[o][i]
}
clone(e) {

    const t = c.create(this.id, {

        outer: this.coEdgePath.outer.map((e => e.clone())),
        holes: this.coEdgePath.holes.map((e => e.map((e => e.clone()))))
    }, this._layer, this.linkWallIds.slice());
return t.shellWrapper = this.shellWrapper,
t.topoFaces = this.topoFaces.slice(),
t.faceIds = this.faceIds.slice(),
t.splitCurves = (null  ==  e ? void 0 : e.splitCurves)  ||  this.cloneSplitCurves(),
t
}
cloneSplitCurves() {

    return this.splitCurves.length ? this.splitCurves.map((e => {

        const t = {

            curve: e.curve.clone(),
            type: e.type
        };
    return e.startData  &&  (t.startData = {

        topoName: e.startData.topoName.clone(),
        percent: e.startData.percent
    }), e.endData  &&  (t.endData = {

    topoName: e.endData.topoName.clone(),
    percent: e.endData.percent
}), t
})) : []
}
mirror(e) {

    this.coEdgePath.outer.forEach((t => {

        t.curve.transform(e.matrix3), t.curve.reverse()
    })),
this.coEdgePath.outer.reverse(),
this.coEdgePath.holes.forEach((t => {

    t.forEach((t => {

        t.curve.transform(e.matrix3), t.curve.reverse()
    })), t.reverse()
})),
this.splitCurves.forEach((t => t.curve.transform(e.matrix3)))
}
translate(e) {

    this.coEdgePath.outer.forEach((t => {

        t.curve.translate(e)
    })),
this.coEdgePath.holes.forEach((t => {

    t.forEach((t => {

        t.curve.translate(e)
    }))
})),
this.splitCurves.forEach((t => t.curve.translate(e)))
}
dump() {

    const e = {

        topoIds: this.allCoEdgeTopoNameIds
    };
return this.faceIds.length  &&  (e.fIds = this.faceIds),
this.splitCurves.length  &&  (e.sCs = this.splitCurves.map((e => {

    const t = {

        c: e.curve.dump()
    };
return e.startData  &&  (t.sData = {

    n: e.startData.topoName.dump(),
    p: e.startData.percent
}), e.endData  &&  (t.eData = {

n: e.endData.topoName.dump(),
p: e.endData.percent
}), e.type  &&  (t.type = e.type), t
}))),
e
}
load(e) {

    const t = c.loadData(e);
    this.setData(t)
}
static loadData(e) {

    var t;
    return {

        faceIds: e.fIds  ||  [],
        splitCurves: (null   == =  (t = e.sCs)  ||  void 0   == =  t ? void 0 : t.map((e => {

            const {

                c: t,
                sData: o,
                eData: i,
                type: n
            } = e, s = {

            curve: r.Loader.load(t),
            type: n  ||  0
        };
    return o  &&  (s.startData = {

        topoName: a.TopoName.load(o.n),
        percent: o.p
    }), i  &&  (s.endData = {

    topoName: a.TopoName.load(i.n),
    percent: i.p
}), s
})))  ||  []
}
}
setData(e) {

    this.faceIds = e.faceIds,
    this.splitCurves = e.splitCurves
}
}
t.RoomRegion = c
}
