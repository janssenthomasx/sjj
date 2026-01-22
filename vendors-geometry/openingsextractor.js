/**
 * Module: OpeningsExtractor
 * Original ID: 214604
 * Exports: OpeningsExtractor
 */

function(e, t, n) {

    "use strict";
    var o,
    r = this  &&  this.__createBinding  ||  (Object.create ? function(e, t, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(t, n);
        r  &&  !("get" in r ? !t.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return t[n]
            }
    }), Object.defineProperty(e, o, r)
} : function(e, t, n, o) {

void 0   == =  o  &&  (o = n), e[o] = t[n]
}),
a = this  &&  this.__setModuleDefault  ||  (Object.create ? function(e, t) {

    Object.defineProperty(e, "default", {

        enumerable: !0,
        value: t
    })
} : function(e, t) {

e.default = t
}),
i = this  &&  this.__importStar  ||  (o = function(e) {

    return o = Object.getOwnPropertyNames  ||  function(e) {

        var t = [];
        for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[t.length] = n);
        return t
    }, o(e)
}, function(e) {

if (e  &&  e.__esModule) return e;
var t = {
};
if (null  !=  e)
for (var n = o(e), i = 0; i < n.length; i++) "default"  ! ==   n[i]  &&  r(t, e, n[i]);
return a(t, e), t
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.OpeningsExtractor = void 0;
const s = n(722495),
c = n(635589),
l = i(n(815362)),
d = n(333068),
u = n(795964),
h = n(815362),
f = n(159534),
g = [l.MathAlg.CurveCuvePositonType.OVERLAP,
    l.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP];
class p extends s.Extractor {

    constructor(e, t = "centroid", n, o) {

        super(e, t),
        this.windows = new Set,
        this.doors = new Set,
        this.openingFaceMap = new WeakMap,
        this.simplifiedFloorOuter = n,
        this.outerCurves = o ? ? this._getFloorOuter(),
        n  &&  (this.translate2D = this._getTranslate2D(new h.Loop(n))),
        e.structureFaces.reduce(((e, t) => (e.push(...t.openings.map((e => e.tag.split("-")[0]))), e)), []),
        e.structureFaces.forEach((e => {

            e.openings.forEach((t => {

                const n = this.openingFaceMap.get(t) ? ? [];
                c.HSCore.Util.Content.isDoorOpening(t) ? (this.doors.add(t), this.openingFaceMap.set(t, [...n, e])) : t instanceof c.HSCore.Model.Window  &&  (this.windows.add(t), this.openingFaceMap.set(t, [...n, e]))
            })), e.parametricOpenings.forEach((t => {

            this.openingFaceMap.get(t);
            if (t instanceof c.HSCore.Model.ParametricOpening) {

                const n = this.openingFaceMap.get(t) ? ? [];
                c.HSCore.Util.Content.isDoorOpening(t) ? (this.doors.add(t), this.openingFaceMap.set(t, [...n, e])) : (this.windows.add(t), this.openingFaceMap.set(t, [...n, e]))
            }
    }))
}))
}
_extractOpeningsInfo(e, t) {

    const n = [],
    o = [],
    r = this._getOpeningHostInfos(e, t),
    a = r.map((e => e.hostCurveIndex)).sort().join(", "),
    i = new Set(r.map((e => e.openingId)));
    e.forEach((e => {

        if (i.has(e.id)  &&  (e instanceof c.HSCore.Model.Opening  &&  (n.push(e.bottomProfile), o.push(new l.Vector2(e.x, e.y))), e instanceof c.HSCore.Model.ParametricOpening)) {

            const t = e.bottomProfile[0];
            t  &&  (n.push(t), o.push(new l.Vector2(e.getCenterPoint().x, e.getCenterPoint().y)))
        }
}));
const s = n.map((e => e.map((e => e.clone().translate(this.translate2D))))),
u = o.map((e => e.clone().translate(this.translate2D)));
return {

    bottomProfileGeomCollectionWKT: d.WKTUtils.outersToGeometryCollectionWKT(s),
    centerPtsGeomCollectionWKT: d.WKTUtils.pointsToGeometryCollectionWKT(u),
    centerPtsMultiPointWKT: d.WKTUtils.pointsToMultiPointWKT(u),
    count: r.length,
    normalizedType: this.normalizeType,
    openingType: t,
    hostCurveIndexStr: a,
    hostInfos: r
}
}
_getOpeningHostInfos(e, t) {

    const n = Array.from(e).map((e => this._getOpeningHostInfo(e, t))).flat().filter((e => e.hostCurveIndex > -1  &&  !!e.openingFloorOverlapCurve));
    return p.sortOpeningHostInfos(n)
}
getDoorHostInfos() {

    return this._getOpeningHostInfos(this.doors, "door")
}
getOpeningHostInfos() {

    return {

        windows: this._getOpeningHostInfos(this.windows, "window"),
        doors: this._getOpeningHostInfos(this.doors, "door")
    }
}
_getFloorOuter() {

    return this.simplifiedFloorOuter ? this.simplifiedFloorOuter : this.floor.worldRawPath2d.outer
}
_getOpeningHostInfo(e, t) {

    let n = -1;
    const o = this._getFloorOuter(),
    r = u.ConstraintUtil.getFloorOuterStartIndex(o),
    a = [];
    for (let e = 0; e < o.length; e++) {

        const t = o[(r + e) % o.length];
        a.push({

            curve: t,
            index: e
        })
}
const i = this.openingFaceMap.get(e),
s = [];
for (const o of i) {

    const r = o.faceInfo.curve;
    let i,
    c = 0,
    d = 0,
    u = 0,
    h = "invalid";
    if (r instanceof l.Line2d) {

        const o = a.find((e => g.includes(l.MathAlg.PositionJudge.curveCurveOverlap(r, e.curve))));
        if (o  &&  o.curve instanceof l.Line2d) {

            const r = o.curve,
            a = (0, f.findLineGroupInCurves)(r, this.outerCurves);
            if (a) {

                n = a.index,
                h = a.group;
                const o = a.line;
                if (i = e.bottomProfile.flat().find((e => g.includes(l.MathAlg.PositionJudge.curveCurveOverlap(e, r)))) ? .clone(), i) {

                    const r = i.getStartPt(),
                    a = i.getEndPt(),
                    l = o.getRange(),
                    f = l.getLength(),
                    g = l.min,
                    p = (l.clamp(o.getParamAt(a)) - g) / f,
                    y = (l.clamp(o.getParamAt(r)) - g) / f;
                    c = Math.min(p, y),
                    d = Math.max(p, y),
                    u = c + (d - c) / 2,
                    s.push({

                        hostCurveIndex: n,
                        openingIndex: 0,
                        group: h,
                        posParam: {

                            startParam: c,
                            endParam: d,
                            centerParam: u
                        },
                    openingFloorOverlapCurve: i ? .translate(this.translate2D),
                    openingId: e.id,
                    openingType: t,
                    categoryId: e.metadata.categories[0],
                    hostCurveLength: o.getLength(),
                    linkRoomType: e.linkFaces.find((e => !e.roomInfo ? .floors.includes(this.floor))) ? .roomInfo ? .floors[0] ? .roomType ? ? "",
                    zBottom: e.z,
                    zTop: e.z + e.ZSize,
                    contentType: e.contentType.getTypeString()
                })
        }
}
}
}
}
return s
}
extract() {

    const e = this._extractOpeningsInfo(this.doors, "door"),
    t = this._extractOpeningsInfo(this.windows, "window");
    return {

        doorsBottomProfilesWKT: e.bottomProfileGeomCollectionWKT,
        windowsBottomProfilesWKT: t.bottomProfileGeomCollectionWKT,
        hostInfos: [...e.hostInfos,
            ...t.hostInfos]
    }
}
static sortOpeningHostInfos(e) {

    const t = new Map;
    return e.forEach((e => {

        const n = t.get(e.hostCurveIndex) ? ? [];
        n.push(e), t.set(e.hostCurveIndex, n)
    })),
t.forEach(((e, t) => {

    e.sort(((e, t) => e.posParam.startParam - t.posParam.startParam)).forEach(((e, t) => e.openingIndex = t))
})),
e
}
}
t.OpeningsExtractor = p
}
