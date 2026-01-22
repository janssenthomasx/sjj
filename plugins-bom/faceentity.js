/**
 * Module: FaceEntity
 * Original ID: 742386
 * Exports: FaceEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceEntity = void 0;
var r = n(a(797560)),
o = n(a(420799)),
i = n(a(684190)),
l = n(a(999944)),
c = n(a(126007)),
s = n(a(474653)),
u = n(a(690294)),
d = a(321465),
p = a(635589),
f = a(306931),
m = a(919367);

function g(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(a), !0).forEach((function(t) {

        (0, r.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : g(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function y(e, t, a) {

    return t = (0, s.default)(t),
    (0, c.default)(e, v() ? Reflect.construct(t, a  ||  [], (0, s.default)(e).constructor) : t.apply(e, a))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.FaceEntity = function(e) {

    function t(e) {

        var a;
        return (0, i.default)(this, t),
        (a = y(this, t)).roomId = void 0,
        a.roomId = e  ||  "",
        a
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: e.Class
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = new d.InstanceData(e.id),
    a = p.HSCore.Util.Face.getFaceType(e),
    n = p.HSCore.Paint.PaintsUtil.getPaintBoundingSize(e, a),
    r = m.Utils.formatNumberPoints([n.width, n.height]);
    t.addParameter(new d.Parameter("size", r, d.DataType.ArrayPoint2D));
    var i = p.HSCore.Util.TgWall.getArea(e.realPath2d),
    l = m.Utils.getObstaclePath(e, !0, !0).map((function(e) {

        return m.Utils.getArea(e)
    })),
c = l.length > 0 ? l.reduce((function(e, t) {

    return e + t
})) : 0,
s = m.Utils.getOpeningPath(e, !0),
u = 0,
f = s.map((function(e) {

    var t = m.Utils.getArea(e.path);
    return u  +=  t, {

        id: e.id,
        type: e.type,
        area: t
    }
})),
g = {

    fullArea: i + u,
    holeArea: f.map((function(e) {

        return e.area
    })),
obstacleArea: l,
validArea: i - c,
openHoleInfos: f
},
y = [];
if (e instanceof p.HSCore.Model.Ceiling) {

    var v = p.HSCore.Util.Layer.getEntityLayer(e);
    v  &&  v.forEachContent((function(t) {

        (t instanceof p.HSCore.Model.CustomizedCeilingModel  ||  t instanceof p.HSCore.Model.CustomizedModel)  &&  ((t.getHost()  ||  {

            id: ""
        }).id   == =  e.id  &&  y.push(m.Utils.getTotalProjectionArea(t)))
}))
} else e instanceof p.HSCore.Model.Face  &&  e.getMaster() instanceof p.HSCore.Model.Wall  &&  Object.values(e.contents).forEach((function(t) {

if (t instanceof p.HSCore.Model.CustomizedBackgroundWall  ||  t instanceof p.HSCore.Model.CustomizedModel) {

    var a = t.host,
    n = e.getMaster();
    if (a instanceof p.HSCore.Model.Face) {

        var r = p.HSCore.Util.Face.getHostFaceFromWall(n, t);
        r  &&  r.id   == =  e.id  &&  y.push(m.Utils.getTotalProjectionArea(t))
    }
}
}));
if (y.length > 0) {

    var b = y.reduce((function(e, t) {

        return e + t
    })),
_ = g.obstacleArea.length > 0 ? g.obstacleArea.reduce((function(e, t) {

    return e + t
})) : 0;
if (b + _ > g.fullArea) {

    var C = g.fullArea - b;
    g.obstacleArea = y, g.validArea = C > 0 ? C : 0
} else {

var S = g.fullArea - (b + _);
g.obstacleArea = [].concat(y, (0, o.default)(g.obstacleArea)), g.validArea = S > 0 ? S : 0
}
}
var P = {
};
e.material.mixpaint ? P.paveId = m.Utils.isFaceGroupIndependentOutput() ? "".concat(e.id, ", ").concat(e.material.mixpaint.id) : e.material.mixpaint.id : "local"  ! ==   e.material.seekId  &&  "generated"  ! ==   e.material.seekId  &&  (P.material = m.Utils.getCategoryData(e.material));
var k = this.calcWallFaceOpens(e),
w = e.roomInfos[0],
T = this.roomId;
!T  &&  w  &&  w.floors  &&  w.floors[0]  &&  (T = w.floors[0].id);
var M = e.getMaster(),
D = M ? M.id : "",
I = h(h({
}, g), {

fullArea: m.Utils.formatNumberPoints(g.fullArea),
holeArea: m.Utils.formatNumberPoints(g.holeArea),
obstacleArea: m.Utils.formatNumberPoints(g.obstacleArea),
validArea: m.Utils.formatNumberPoints(g.validArea)
});
return t.addParameter(new d.Parameter("area", I, d.DataType.Object), new d.Parameter("openHoleInfos", s, d.DataType.Object), new d.Parameter("2D", P, d.DataType.Object), new d.Parameter("roomId", T, d.DataType.String), new d.Parameter("parentId", D, d.DataType.String), new d.Parameter("openings", k, d.DataType.StringArray)), t
}
}, {

key: "calcWallFaceOpens",
value: function(e) {

    var t = [],
    a = [].concat((0, o.default)(e.openings), (0, o.default)(e.parametricOpenings));
    for (var n in a) {

        var r = a[n];
        r instanceof p.HSCore.Model.Parametrization.WindowHole ? r.parent  &&  t.push(r.parent.id) : t.push(r.id)
    }
return t
}
}])
}(f.AcceptEntity)
}
