/**
 * Module: CornerMoldingBom
 * Original ID: 468405
 * Exports: CornerMoldingBom
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CornerMoldingBom = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = a(635589),
c = a(815362),
s = a(919367),
u = 1e-5;
t.CornerMoldingBom = function() {

    return (0, i.default)((function e(t, a) {

        (0, o.default)(this, e), this.face1 = t, this.face2 = a, this.shareEdge = void 0, this.corners = void 0, this.corners = [];
        for (var n = t.rawPath.outer, r = a.rawPath.outer, i = [], l = 0; l < n.length; l++)
        for (var s = n[l], u = 0; u < r.length; u++) {

            var d = r[u];
            c.MathAlg.CurveCurveColinear.curve3ds(s, d)  &&  i.push(s, d)
        }
    this.shareEdge = c.MathAlg.CurveCurveMerge.mergeCurves3ds(i)[0]
}), [{

    key: "calcCornerMolding",
    value: function() {

        if (!this.shareEdge) return [];
        var e = this.getFaceCornerMolding(this.face1),
        t = this.getFaceCornerMolding(this.face2),
        a = e  &&  this.filterRepeat(e),
        n = t  &&  this.filterRepeat(t);
        return a  &&  n ? this.computeShareEdge(a, n) : []
    }
}, {

key: "getFaceCornerMolding",
value: function(e) {

    var t, a = this;
    if (null  ! ==   (t = e.material)  &&  void 0  ! ==   t  &&  t.mixpaint) {

        var n = e.holesPath2d;
        n.push.apply(n, (0, r.default)(s.Utils.getObstaclePath(e, !1)));
        var o = e.surfaceObj.localToWorld.inversed()  ||  new c.Matrix4,
        i = this.getGroupFaceTransform(e);
        i  &&  (o.preMultiply(c.Matrix4.makeByMatrix3(i)), n.forEach((function(e) {

            e.outer.forEach((function(e) {

                return e.transform(i)
            })), e.holes.forEach((function(e) {

            return e.forEach((function(e) {

                return e.transform(i)
            }))
    }))
})));
var l = this.shareEdge.transformed(o),
u = c.Plane.XOY().getCurve2d(l),
d = [],
p = o.inversed()  ||  new c.Matrix4,
f = e.material.mixpaint.mixPave;
return f.forEachRegion((function(e) {

    a.getRegionEdge(e, n, u, p, d)
})), f.forEachFreeRegion((function(e) {

a.getRegionEdge(e, n, u, p, d)
})), d
}
}
}, {

key: "getGroupFaceTransform",
value: function(e) {

    if (e.material  &&  e.material.mixpaint) {

        var t = new l.HSCore.Model.MixPaintDecorator(e.material.mixpaint).getFaceGroupOffset(e.id);
        return t ? c.Matrix3.makeTranslate({

            x: t.left,
            y: t.bottom
        }) : void 0
}
}
}, {

key: "getRegionEdge",
value: function(e, t, a, n, r) {

    if (e.pattern instanceof l.HSPaveSDK.PavePattern) {

        var o = [e.path.clone()],
        i = t.length > 0 ? l.HSCore.Geometry.TgUtil.clip(o, t, l.HSPaveSDK.ClipMode.Diff) : o;
        0  ! ==   i.length  &&  i.forEach((function(e) {

            e.outer.filter((function(e) {

                return c.MathAlg.CurveCurveColinear.curve2ds(e, a)
            })).forEach((function(e) {

            var t = c.Vector3.XY(e.getStartPt()).transform(n),
            a = c.Vector3.XY(e.getEndPt()).transform(n);
            r.push([t, a])
        }))
}))
}
}
}, {

key: "filterRepeat",
value: function(e) {

    var t = [];
    if (0   == =  e.length) return t;
    var a = this.shareEdge.getEndPt(),
    n = this.shareEdge.getStartPt(),
    r = a.subtracted(n).normalize(),
    o = e.map((function(e) {

        return e.map((function(e) {

            return {

                length: r.dot(e),
                pt: e
            }
    })).sort((function(e, t) {

    return e.length - t.length
}))
}));
o.sort((function(e, t) {

    return e[0].length - t[0].length
}));
var i = [o[0][0], o[0][1]];
if (1   == =  o.length) return [i];
for (var l = 1; l < o.length; l++) i[1].length < o[l][0].length ? (t.push(i), i = [o[l][0], o[l][1]]) : i[1] = o[l][1], l   == =  o.length - 1  &&  t.push(i);
return t
}
}, {

key: "computeShareEdge",
value: function(e, t) {

    for (var a = [], n = [], o = 0; o < e.length; o++)
    for (var i = e[o], c = 0; c < t.length; c++) {

        var s = t[c];
        if (!(i[1].length < s[0].length  ||  i[0].length > s[1].length)) {

            var d = i[0].length > s[0].length ? i[0] : s[0],
            p = i[1].length < s[1].length ? i[1] : s[1];
            l.HSCore.Util.Math.nearlyEquals(d.length, p.length, u)  ||  n.push([d, p])
        }
}
n.sort((function(e, t) {

    return e[0].length - t[0].length
}));
var f = [],
m = function(e) {

    if (0  ! ==   n.length)
    for (var t = !1, a = 0, o = 0; a < e.length  &&  o < n.length;) {

        var i = e[a],
        l = n[o];
        l[0].length - i[1].length > u ? (!t  &&  f.push(i), t = !1, a++) : i[0].length - l[1].length > u ? (t = !1, o++) : (l[0].length - i[0].length > u  &&  f.push([i[0], l[0]]), i[1].length - l[1].length > u  &&  (o + 1 < n.length  &&  i[1].length < n[o + 1][0].length  ||  o + 1  ==  n.length)  &&  f.push([l[1], i[1]]), t = !0, o++)
    } else f.push.apply(f, (0, r.default)(e))
};
return m(e), m(t), n.forEach((function(e) {

    a.push({

        length: Math.abs(e[1].length - e[0].length),
        line: [e[0].pt, e[1].pt],
        isTwoFace: !0
    })
})), f.forEach((function(e) {

a.push({

    length: Math.abs(e[1].length - e[0].length),
    line: [e[0].pt, e[1].pt],
    isTwoFace: !1
})
})), a
}
}])
}()
}
