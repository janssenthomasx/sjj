/**
 * Module: PaveEntity
 * Original ID: 233980
 * Exports: PaveEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PaveEntity = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(635589),
d = a(321465),
p = a(306931),
f = a(38776),
m = a(919367),
g = a(237198);

function h(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, y() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.PaveEntity = function(e) {

    function t() {

        return (0, o.default)(this, t),
        h(this, t)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "buildChildren",
        value: function(e, t) {

            var a = this,
            n = e.mixPaint,
            r = this._getOutline(e);
            e.outline  &&  m.Utils.isFaceGroupIndependentOutput()  &&  (r = r ? u.HSPaveSDK.ClipperService.ins.clip(e.outline, r, u.HSPaveSDK.ClipMode.Inter) : e.outline);
            var o = this.getParameterValue("faceIds"),
            i = [];
            n.mixPave.independentRegions.forEach((function(e) {

                a.addChild((new g.RegionEntity).accept({

                    region: e,
                    outline: r,
                    mixPave: n.mixPave,
                    faceIds: o
                }, t)), i.push(e.path)
        })), r = r  &&  u.HSPaveSDK.ClipperService.ins.clip(r, i, u.HSPaveSDK.ClipMode.Diff), n.mixPave.regions.forEach((function(e) {

        a.addChild((new g.RegionEntity).accept({

            region: e,
            outline: r,
            mixPave: n.mixPave,
            faceIds: o
        }, t))
}))
}
}, {

key: "buildEntityData",
value: function(e, t) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: e.mixPaint.Class
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = e.mixPaint,
    a = m.Utils.isFaceGroupIndependentOutput(),
    n = a ? "".concat(e.faceType, ", ").concat(t.id) : t.id,
    r = new d.InstanceData(n),
    o = a ? [] : t.faceGroup.getFaceIds().sort(),
    i = a ? e.faceType : e.srcEntity  &&  e.srcEntity.id,
    l = 0   == =  o.length ? [i] : o;
    return r.addParameter(new d.Parameter("faceIds", l, d.DataType.StringArray), new d.Parameter("faceGroupId", o.join("-"), d.DataType.String), new d.Parameter("parentId", i, d.DataType.String)), e.faceOwnerId  &&  r.addParameter(new d.Parameter("faceOwnerId", e.faceOwnerId, d.DataType.String)), r
}
}, {

key: "_getOutline",
value: function(e) {

    var t, a = e.mixPaint;
    if (e.srcEntity instanceof u.HSCore.Model.Face) {

        var n = a.faceGroup.getFaceIds();
        if (n  &&  n.length > 1) {

            var o = a.faceGroup.transformMap,
            i = f.Utils.getGroupFaces(n),
            l = [];
            i.forEach((function(e) {

                var t = [],
                a = e.holesPath2d,
                n = m.Utils.getObstaclePath(e);
                t.push.apply(t, (0, r.default)(a)), t.push.apply(t, (0, r.default)(n));
                var i = o[e.id];
                i  &&  t.forEach((function(e) {

                    e.outer.forEach((function(e) {

                        return e.transform(i)
                    })), e.holes.forEach((function(e) {

                    return e.map((function(e) {

                        return e.transform(i)
                    }))
            }))
    })), l.push.apply(l, t)
}));
var c = a.getBackgroundPath();
if (!c) return;
t = u.HSCore.Geometry.TgUtil.clip([c], l, u.HSPaveSDK.ClipMode.Diff)
} else if (e.srcEntity) {

var s = e.srcEntity,
d = s.rawPath2d,
p = m.Utils.getOpeningPath(s),
g = m.Utils.getObstaclePath(s),
h = [].concat((0, r.default)(p), (0, r.default)(g));
t = u.HSCore.Geometry.TgUtil.clip([d], h, u.HSPaveSDK.ClipMode.Diff)
}
return t
}
}
}])
}(p.AcceptEntity)
}
