/**
 * Module: ExposedCornerCreator
 * Original ID: 230181
 * Exports: ExposedCornerCreator
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExposedCornerCreator = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = a(815362),
c = a(176923),
s = a(468405);
t.ExposedCornerCreator = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.layer = void 0
    }), [{

        key: "create",
        value: function(e) {

            var t = this,
            a = [];
            this.layer = e;
            var n = e.id;
            return e.forEachRoom((function(e) {

                try {

                    var o = t.getExposedCorner(e);
                    o  &&  (o.forEach((function(e) {

                        return e.layerId = n
                    })), a.push.apply(a, (0, r.default)(o)))
            } catch (e) {

            console.error(e);
            var i = "Find Exposed Corner In Walls Failed";
            HSApp.App.getApp().errorLogger.push(i, {

                errorStack: new Error(i),
                description: i,
                errorInfo: {

                    info: e,
                    path: {

                        file: "homestyler-tools-web/web/plugin/bom4/sdk/bom3/exposedcorner/exposed-corner-creator.ts",
                        functionName: "create()"
                    }
            }
    })
}
})), a
}
}, {

key: "getExposedCorner",
value: function(e) {

    var t = this,
    a = [];
    return e.roomInfos.forEach((function(n) {

        for (var o = n.faces, i = 0; i < o.length; i++)
        for (var u = function() {

            var n = o[i],
            u = o[d],
            p = n.rawPath.outer.map((function(e) {

                return e.getStartPt()
            })),
        f = u.rawPath.outer.map((function(e) {

            return e.getStartPt()
        })),
    m = p.find((function(e) {

        return f.find((function(t) {

            return e.equals(t)
        }))
}));
if (!m) return 0;
var g = n.rawPath.outer.find((function(e) {

    return e.containsPoint(m)  &&  l.MathUtil.isNearlyEqual(e.getStartTangent().z, 0)
})),
h = u.rawPath.outer.find((function(e) {

    return e.containsPoint(m)  &&  l.MathUtil.isNearlyEqual(e.getStartTangent().z, 0)
}));
if (!g  ||  !h) return 0;
var y = [0, 100],
v = new l.Line2d(g.getMidPt(), n.surfaceObj.getNormal(), y),
b = new l.Line2d(h.getMidPt(), u.surfaceObj.getNormal(), y);
if (0  ==  l.MathAlg.Intersect.curve2ds(v, b).length  &&  !v.isParallelTo(b)) {

    var _ = n.id + "-" + u.id,
    C = n.rawPath.outer.filter((function(e) {

        return e.getProjectedPtBy(m).equals(m)  &&  e.getStartTangent().isParallel(l.Vector3.Z())
    })),
S = [];
C.forEach((function(e) {

    var a = t.modelSpaceLineToViewSpace([e.getStartPt(), e.getEndPt()]);
    S.push.apply(S, (0, r.default)(a))
}));
var P = C.reduce((function(e, t) {

    return e + t.getLength()
}), 0),
k = {

    processorType: c.BomProcessorResultType.ExposedCornerInfo,
    roomId: e.id,
    cornerInfo: {

        line: S,
        length: P
    },
entity: {

    instance: {

        id: _,
        parentId: e.id
    },
type: {

    classType: "ExposedCorner"
}
}
},
w = new s.CornerMoldingBom(n, u).calcCornerMolding();
w.length > 0  &&  (w.forEach((function(e) {

    e.line = t.modelSpaceLineToViewSpace(e.line)
})), k.paveInfo = w), a.push(k)
}
}, d = i + 1; d < o.length; d++) u()
})), a
}
}, {

key: "modelSpaceLineToViewSpace",
value: function(e) {

    var t = [];
    return e.forEach((function(e) {

        var a = HSApp.View.T3d.Util.ModelSpaceToViewSpace(e);
        t.push([a.x, a.y, a.z])
    })), t
}
}])
}()
}
