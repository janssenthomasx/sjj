/**
 * Module: CustomizedPMInsEntity
 * Original ID: 105785
 * Exports: CustomizedPMInsEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMInsEntity = void 0;
var o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(321465),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var a = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? n : a) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, t)
}(a(815362)),
p = a(635589),
f = a(306931),
m = a(116057),
g = a(546843),
h = a(727039),
y = a(401382),
v = a(919367);

function b(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return _(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function _(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function C(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, S() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.CustomizedPMInsEntity = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = C(this, t))._sourceDatas = [],
        e
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "buildEntityData",
        value: function(e) {

            this.updateSourceDatas(e), this.setInstanceData(this.getInstanceData(e)), this.setType((0, m.genEntityTypeFromContent)(e))
        }
}, {

key: "buildChildren",
value: function() {

    var e = this;
    this._sourceDatas.filter((function(e) {

        return "face"   == =  e.type
    })).forEach((function(t) {

    e.addChild((new g.CustomizedPMInsFaceEntity).accept(t))
})), this._sourceDatas.filter((function(e) {

return "edge"   == =  e.type
})).forEach((function(t) {

e.addChild((new h.CustomizedPMInsEdgeEntity).accept(t))
})), this._sourceDatas.filter((function(e) {

return "lightband"   == =  e.type  ||  "lightslot"   == =  e.type  ||  "molding"   == =  e.type
})).forEach((function(t) {

e.addChild((new y.CustomizedPMInsMoldingEntity).accept(t))
}))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = (0, m.genInstanceDataFromContent)(e),
    a = e.getHostRoom();
    if (1   == =  a.length) {

        var n = a[0]  &&  a[0].id;
        t.addParameter(new u.Parameter("roomId", n, u.DataType.String)), this.updateRoomOverlapInfo(a[0]);
        var r = this.getHostFace(e);
        r  &&  t.addParameter(new u.Parameter("hostFace", r.id, u.DataType.String));
        var o = this._sourceDatas.filter((function(e) {

            return "face"   == =  e.type  &&  !e.overlap
        })).reduce((function(e, t) {

        return t.validArea + e
    }), 0);
t.addParameter(new u.Parameter("surfaceArea", v.Utils.formatNumberPoints(o), u.DataType.Number))
}
var i = HSApp.App.getApp().floorplan.scene,
l = i.findLayer((function(t) {

    return t  ! ==   i.outdoorLayer  &&  e.isInstanceInLayer(t)
}));
if (l) {

    var c = l.id;
    t.addParameter(new u.Parameter("layerId", c, u.DataType.String))
}
return t
}
}, {

key: "updateSourceDatas",
value: function(e) {

    var t = (new d.Matrix4).fromArray(e.getTransformMatrix().toArray());
    if (t.isIdentity()) t = void 0;
    else {

        var a = t.getTranslation().multiply(1e3);
        t.setTranslation(a)
    }
var n = DiySdk.DmDiyApi.getBomData(e.modelingDocId, e.instanceId, t),
r = e.id + ", ";
n.forEach((function(e) {

    return e.path = r + e.path
})), this._sourceDatas = n
}
}, {

key: "updateRoomOverlapInfo",
value: function(e) {

    var t, a = this._sourceDatas.filter((function(e) {

        return "face"   == =  e.type
    })),
n = this.getRoomPlaneInfos(e),
r = b(a);
try {

    for (r.s(); !(t = r.n()).done;) {

        var o = t.value;
        if (o.facePlane) {

            var i, l = (new THREE.Vector3).copy(o.facePlane.n),
            c = (new THREE.Vector3).copy(o.facePlane.o),
            s = b(n);
            try {

                for (s.s(); !(i = s.n()).done;) {

                    var u = i.value;
                    if (this.isPlaneOverlap(u, l, c)) {

                        o.overlap = u;
                        break
                    }
            }
    } catch (e) {

    s.e(e)
} finally {

s.f()
}
}
}
} catch (e) {

r.e(e)
} finally {

r.f()
}
}
}, {

key: "getHostFace",
value: function(e) {

    var t = this._sourceDatas.filter((function(e) {

        return "face"   == =  e.type
    })).filter((function(e) {

    return e.overlap
}));
if (t.length) {

    var a;
    if (e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall)  &&  (a = p.HSCore.Model.Wall), e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling)  &&  (a = p.HSCore.Model.Ceiling), e.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform)  &&  (a = p.HSCore.Model.Floor), a) {

        var n = t.filter((function(e) {

            return e.overlap.host instanceof a
        }));
    if (n.length) return n[0].overlap.host
}
return t[0].overlap.host
}
}
}, {

key: "isPlaneOverlap",
value: function(e, t, a) {

    var n = e.plane;
    if (Math.abs(Math.abs(t.dot(n.normal)) - 1) > .01) return !1;
    var r = n.distanceToPoint(a),
    o = .002;
    return e.host instanceof p.HSCore.Model.Floor  &&  (o = .05), r  <=  o
}
}, {

key: "getFacePlane",
value: function(e, t) {

    var a = e.getOuterLoopPolygon();
    if (a  &&  !(a.length  <=  2)) {

        var n = a.map((function(e) {

            return new THREE.Vector3(e.x, e.y, e.z + t)
        })),
    r = n[0],
    o = n.filter((function(e) {

        return !GeLib.VectorUtils.isPointEqual(e, r)
    }));
if (o.length) {

    var i = o[0],
    l = new THREE.Line3(r, i),
    c = n.find((function(e) {

        return !GeLib.LineUtils.isPointOnLine(e, l)
    }));
if (c) return (new THREE.Plane).setFromCoplanarPoints(r, i, c)
}
}
}
}, {

key: "getRoomPlaneInfos",
value: function(e) {

    var t, a = this,
    n = p.HSCore.Util.Layer.getEntityLayer(e),
    r = n  &&  n.height,
    o = p.HSCore.Util.Layer.getAltitude(n),
    i = [],
    l = e.roomInfos[0],
    c = l.structures,
    s = l.faces,
    u = b(c);
    try {

        var d = function() {

            var e = t.value;
            if (p.HSCore.Util.Wall.isArcWall(e)) return 1;
            var n, r = b(s.filter((function(t) {

                return t.hasParent(e)
            })));
        try {

            for (r.s(); !(n = r.n()).done;) {

                var l = n.value,
                c = a.getFacePlane(l, o);
                c  &&  i.push({

                    plane: c,
                    host: e
                })
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
};
for (u.s(); !(t = u.n()).done;) d()
} catch (e) {

u.e(e)
} finally {

u.f()
}
var f = [e],
m = p.HSCore.Util.Floor.getFloorCeiling(e);
m  &&  f.push(m);
for (var g = 0, h = f; g < h.length; g++) {

    var y = h[g],
    v = o;
    y instanceof p.HSCore.Model.Ceiling  &&  (v = o + r);
    var _ = this.getFacePlane(y, v);
    _  &&  i.push({

        plane: _,
        host: y
    })
}
return i
}
}])
}(f.AcceptEntity)
}
