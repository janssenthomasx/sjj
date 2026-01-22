/**
 * Module: ConstraintsExtractor
 * Original ID: 891196
 * Exports: ConstraintsExtractor
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConstraintsExtractor = void 0;
const o = n(635589),
r = n(815362),
a = n(225692),
i = n(288839),
s = n(206618),
c = n(420733),
l = n(629764),
d = n(76268),
u = n(893467),
h = n(180545),
f = n(224267),
g = n(501824);

function p(e, t) {

    const n = e.trimmed,
    o = t.trimmed,
    a = n,
    i = n.getLoops()[0],
    s = o.getLoops()[0];
    if (!i ? .length  ||  !s ? .length) return !1;
    const c = new r.Loop(i.map((e => a.getCurve2d(e)))),
    l = new r.Loop(s.map((e => a.getCurve2d(e))));
    return r.MathAlg.PositionJudge.loopToLoop(c, l)  ! ==   r.MathAlg.LoopLoopPositonType.OUT
}

function y(e, t) {

    const n = s.EntityObject.fromContent(new g.FakeContent),
    o = a.ContentConstraintObjectFactory.isContentGroupCo(e) ? s.GroupObject.fromGroupCo(e) : s.EntityObject.fromContent(e.content),
    r = t instanceof a.ContentConstraintObject ? a.ContentConstraintObjectFactory.isContentGroupCo(t) ? s.GroupObject.fromGroupCo(t) : s.EntityObject.fromContent(t.content) : s.RoomObject.fromFloorDump(t.floorDump);
    n.add(o),
    n.add(r);
    const h = c.BodyOperator.createFromEntity(o, n),
    f = c.BodyOperator.createFromEntity(r, n),
    y = e => {

        const t = h.findFace((t => t.type   == =  e)),
        n = f.boundFaces.filter((e => {

            return n = t, o = e, [
                [l.EN_TYPE.EN_TOP, l.EN_TYPE.EN_BOTTOM],
                [l.EN_TYPE.EN_FRONT, l.EN_TYPE.EN_BACK, "indexBased_x1", "indexBased_x2"],
                [l.EN_TYPE.EN_LEFT, l.EN_TYPE.EN_RIGHT, "indexBased_y1", "indexBased_y2"]
            ].find((e => e.includes(n.type))).some((e => o.type   == =  e))  &&  p(t, e);
        var n, o
    })).map((e => ({

    face: t,
    refFace: e,
    distance: d.FaceOperator.distanceFromFace1ToFace2(t, e),
    isOverlappedOnSamePlane: p(t, e)
})));
return n.sort(((e, t) => Math.abs(e.distance) - Math.abs(t.distance)))[0]
},
m = e => e.map(y).sort(((e, t) => e.isOverlappedOnSamePlane  &&  !t.isOverlappedOnSamePlane ? -1 : !e.isOverlappedOnSamePlane  &&  t.isOverlappedOnSamePlane ? 1 : Math.abs(e.distance) - Math.abs(t.distance)))[0],
b = m([l.EN_TYPE.EN_FRONT, l.EN_TYPE.EN_BACK]),
v = m([l.EN_TYPE.EN_LEFT, l.EN_TYPE.EN_RIGHT]),
T = m([l.EN_TYPE.EN_BOTTOM, l.EN_TYPE.EN_TOP]),
_ = [];
return b  &&  v  &&  T ? ([b, v, T].forEach((n => {

    const {

        face: o,
        refFace: r,
        distance: a
    } = n, s = {

    id: (0, u.idGenerator)(),
    contentId: e.id,
    refContentId: t.id,
    constraint: {

        type: i.ConstraintType.distanceAsIs,
        data: {

            selfFaceType: o.type,
            refContentId: t.id,
            refFaceType: r.type,
            distance: a,
            refFaceId: r.faceId
        }
},
subConstraintIds: []
};
e.constraints.push(s), _.push(s)
})), _) : _
}
t.ConstraintsExtractor = class {

    execute(e, t) {

        const n = t.map((e => (0, s.contentToContentBoxDump)(e))),
        o = a.FloorConstraintObject.dumpFromFloor(e);
        return this.executeByDumps(o, n)
    }
executeByDumps(e, t) {

    const n = f.GroupUtil.grouping(e, t),
    o = a.RegionConstraintObject.fromContentDumps(n.dumps);
    o.type = i.RegionType.Bed,
    o.floorDump = e,
    this.regionObject = o;
    const r = [...this.extractConstraints("host"),
        ...this.extractConstraints("c2c")],
    s = this.extractConstraints("c2r");
    return {

        roomMeta: {

            floorOutline: [],
            roomType: e.roomType,
            numOfOuterCurves: e.worldRawPath2dDump.outer.length
        },
    roomFeatures: [],
    regionObjects: [o],
    contentObjects: [...o.contentConstraintObjects],
    roomRegionConstraints: [],
    regionRegionConstraints: [],
    regionContentConstraints: s,
    contentContentConstraints: r,
    groupInfos: n.extractInfos
}
}
extractConstraints(e) {

    const {

        regionObject: t
    } = this;
switch (e) {

    case "c2c":
    return m[t.type] ? m[t.type](t.contentConstraintObjects) : [];
    case "c2r":
    return v[t.type] ? v[t.type](t) : [];
    case "host":
    return b[t.type] ? b[t.type](t) : [];
    default:
    return []
}
}
};
const m = {

    [i.RegionType.Bed]: e => {

        const t = [];
        for (const n of h.contentToContentConstraintRules) {

            const {

                contentType: o,
                refContentType: r,
                constraintType: a,
                refContentFinder: s
            } = n,
        c = e.filter((e => e.contentType.isTypeOf(o)));
        for (const n of c)
        if (!n.constraints.length) {

            const o = e.filter((e => e.contentType.isTypeOf(r)));
            let c;
            if (o.length > 1) c = s ? s(n, o) : o[0];
            else {

                if (1  ! ==   o.length) continue;
                c = o[0]
            }
        a   == =  i.ConstraintType.distanceAsIs  &&  t.push(...y(n, c))
    }
}
return t
}
},
b = {

    [i.RegionType.Bed]: e => {

        const t = e.contentConstraintObjects,
        n = [];
        return t.forEach((e => {

            if (!e.constraints.length) {

                const o = t.find((t => t.tag   == =  e.hostTag));
                o  &&  n.push(... function(e, t) {

                    const n = y(e, t);
                    return e.hostId = t.id, n
                }(e, o))
        }
})),
n
}
},
v = {

    [i.RegionType.Bed]: e => {

        const t = e.contentConstraintObjects,
        n = [];
        return t.forEach((o => {

            if (o.hostTag ? .includes("Face")) n.push(... function(e, t) {

                const n = y(e, t),
                o = e.hostTag,
                r = t.getBodyFaceIdOfFaceTag(o);
                return e.hostId = r, n
            }(o, e));
        else {

            const r = t.find((e => e.tag   == =  o.hostTag)) ? .id;
            if (r) o.hostId = r;
            else {

                const t = o.hostTag,
                n = e.getBodyFaceIdOfFaceTag(t);
                o.hostId = n
            }
        n.push(...y(o, e))
    }
})),
n
}
};
i.RegionType.Bed
}
