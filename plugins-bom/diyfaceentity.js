/**
 * Module: DIYFaceEntity
 * Original ID: 765661
 * Exports: DIYFaceEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DIYFaceEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(635589),
u = a(286349),
d = a(321465),
p = a(306931),
f = a(919367);

function m(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.DIYFaceEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: u.ModelClassName.NgFace
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t, a = new d.InstanceData(e.faceId),
    n = s.HSCore.Paint.PaintsUtil.getPaintBoundingSize(e.content, e.faceId),
    r = [n.width, n.height];
    a.addParameter(new d.Parameter("size", f.Utils.formatNumberPoints(r), d.DataType.ArrayPoint2D));
    var o = s.HSCore.Util.BackgroundPath.getCurvePath(e.content, e.faceId),
    i = {

        fullArea: f.Utils.getAreaByCurve2D(o.outer),
        validArea: f.Utils.getArea({

            outer: o.outer,
            holes: null  ! ==   (t = o.holes)  &&  void 0  ! ==   t ? t : []
        })
},
l = {
},
c = e.content.getFaceMaterial(e.faceId);
return c  &&  c.mixpaint ? l.paveId = f.Utils.isFaceGroupIndependentOutput() ? "".concat(e.faceId, ", ").concat(c.mixpaint.id) : c.mixpaint.id : "local"  ! ==   (c = e.content.getNormalFaceMaterialData(e.faceId)).seekId  &&  "generated"  ! ==   c.seekId  &&  (l.material = f.Utils.getCategoryData(c)), a.addParameter(new d.Parameter("area", i, d.DataType.Object), new d.Parameter("2D", l, d.DataType.Object), new d.Parameter("parentId", e.content.id, d.DataType.String)), a
}
}])
}(p.AcceptEntity)
}
