/**
 * Module: module_value
 * Original ID: value
 */

function(e) {

    var t = HSApp.App.getApp().transManager;
    [e,
        d.DecorationUtil.getCeilingByFloor(e)].concat((0, s.default)(e.structureFaces)).forEach((function(e) {

        if (e instanceof g.HSCore.Model.Face) {

            var n = g.HSCore.Util.FaceGroup.getGroupFaces(e);
            if (n.length > 1  &&  n[0].material) {

                var a, o = n[0].material,
                i = [],
                r = P(n);
                try {

                    for (r.s(); !(a = r.n()).done;) {

                        var l, s, c = a.value,
                        u = null  ! ==   (l = o.clone().mixpaint)  &&  void 0  ! ==   l ? l : {
                        };
                    null   == =  (s = u.faceGroup)  ||  void 0   == =  s  ||  s.clear(), u.faceEntity = c;
                    var d = g.HSCore.Util.FaceGroup.getFaceGroupTransform(c);
                    if (d) {

                        var f, h, y = g.HSCore.Util.BackgroundPath.getCurvePath(c),
                        _ = null  ! ==   (f = null   == =  (h = u.mixPave)  ||  void 0   == =  h ? void 0 : h.BBox)  &&  void 0  ! ==   f ? f : {
                        },
                    S = {

                        basePoint: new m.Vector2(_.min.x, _.max.y)
                    };
                if (d.isIdentity()) u.updateBackgroundPolygon(y, S);
                else {

                    var b, M = v.MathIntegration.ins.transformPath(y, d);
                    u.updateBackgroundPolygon(M, S);
                    var x = null  ! ==   (b = d.inversed())  &&  void 0  ! ==   b ? b : new m.Matrix3,
                    w = (new p.Matrix3).fromArray(x.toArray());
                    u.transform(w)
                }
            i.push(u)
        }
}
} catch (e) {

r.e(e)
} finally {

r.f()
}
var T = t.createRequest(C.RequestType.SplitFaceGroupMixPaint, [n, i, []]);
t.commit(T, !0)
}
}
}))
}
