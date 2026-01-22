/**
 * Module: module_976983
 * Original ID: 976983
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(635589);

function l(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return s(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function s(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.default = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "_getObstacleContents",
        value: function(e, t) {

            var n = [],
            i = e.getHost()   == =  t ? t : void 0;
            if (!i) return [];
            var a, o, s = l(Object.values(face.parent.contents).filter((function(e) {

                return e.getHost()   == =  face
            })));
        try {

            for (s.s(); !(a = s.n()).done;) {

                var c = a.value;
                c.isFlagOn(r.HSCore.Model.EntityFlagEnum.removed)  ||  (c instanceof r.HSCore.Model.Obstacle  ||  c.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  c instanceof r.HSCore.Model.CustomizedModel)  &&  (c.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  n.push(c))
            }
    } catch (e) {

    s.e(e)
} finally {

s.f()
}
for (var u in i.openings) i.openings[u].parameters  &&  "windowHole"   == =  i.openings[u].parameters.type  ||  n.push(i.openings[u]);
for (var d = 0, p = Object.values(face.parent.parametricOpenings); d < p.length; d++) {

    var g = p[d];
    n.push(g)
}
if (!(i  &&  i instanceof r.HSCore.Model.Face)) return [];
if (!HSApp.App.getApp().geometryManager.getFaceRoomInfo(i)) return [];
if (o = HSApp.App.getApp().geometryManager.getFaceRoomInfo(i).getPrevWallFace(i)) {

    var h, f = l(Object.values(o.parent.contents).filter((function(e) {

        return e.getHost()   == =  o
    })));
try {

    for (f.s(); !(h = f.n()).done;) {

        var m = h.value;
        !m.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  m.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  ||  m.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  n.push(m)
    }
} catch (e) {

f.e(e)
} finally {

f.f()
}
}
return n
}
}, {

key: "getAllClipMeshes",
value: function(e, t) {

    var n = e.getHost();
    if (n  &&  n instanceof r.HSCore.Model.Face) {

        var i = new Map,
        a = n,
        o = this._getObstacleContents(e, a);
        t.updateMatrixWorld();
        var l = new THREE.Box3;
        l.setFromObject(t);
        var s = HSApp.App.getApp(),
        c = [];
        o.forEach((function(e) {

            var t = s.geometryManager.getGeometryObject(e.ID);
            if (t) {

                var a = t.entity instanceof r.HSCore.Model.Door ? t.getClipAidCSGs(n) : t.getClipAidCSGs();
                if (a) {

                    var o = a.csgs,
                    u = a.node;
                    o  &&  Array.isArray(o)  &&  o.forEach((function(e) {

                        var t = e.csg,
                        n = e.box;
                        l.intersectsBox(n)  &&  (c.push(t), i.set(t.uuid, u))
                    }))
            }
    }
}));
var u = r.HSCore.Geometry.Util.getHostFaceClipContentPlanes(e, a, t.matrixWorld);
return {

    clipMeshes: c,
    cutPlanes: u,
    nodeMap: i
}
}
}
}])
}()
}
