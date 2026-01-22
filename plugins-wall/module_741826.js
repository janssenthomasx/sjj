/**
 * Module: module_741826
 * Original ID: 741826
 */

(e, t, n) => {

    function i(e, t) {

        var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!n) {

            if (Array.isArray(e)  ||  (n = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return a(e, t);
                    var n = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? a(e, t) : void 0
            }
    }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

    n  &&  (e = n);
    var i = 0,
    o = function() {
    };
return {

    s: o,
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
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
l = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return l = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        l  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function a(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
var o = n(635589).HSCore,
r = function(e, t) {

    if (e  &&  e.length) {

        var n = t ? {

            point: (new THREE.Vector3).copy(t).multiplyScalar(-1).add(e[0].point)
        } : e[0];
    n.distance = 0;
    for (var i = 0, a = e.length; i < a; i++) {

        var o = (new THREE.Vector2).subVectors(n.point, e[i].point).length();
        e[i].distance = o
    }
for (var r = 0; r < e.length; r++)
for (var l = r + 1; l < e.length; l++)
if (e[r].distance > e[l].distance) {

    var s = e[r];
    e[r] = e[l],
    e[l] = s
}
}
},
l = function(e, t) {

    var n = t.x  ||  0,
    i = t.y  ||  0,
    a = t.z  ||  0,
    r = o.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: n,
    y: i
}, e.rotation);
return {

    x: e.x + r.x,
    y: e.y + r.y,
    z: e.z + a
}
},
s = function(e, t, n) {

    var i = e.x,
    a = e.y,
    o = 0,
    r = new THREE.Vector3(i - t[0].point.x, a - t[0].point.y, o - t[0].point.z);
    return !!GeLib.VectorUtils.isOnLeft(r, n)
},
c = function(e) {

    var t = e.getUniqueParent()  ||  HSApp.App.getApp().floorplan.scene.activeLayer;
    return o.Util.Room.getRoomContentIn(e, t)
},
u = function(e, t) {

    if (e  &&  e instanceof o.Model.Face) {

        var n = e.getUniqueParent();
        if (n  &&  n instanceof o.Model.Layer  &&  e) {

            var i = HSApp.App.getApp().cmdManager,
            a = i.createCommand(HSFPConstants.CommandType.AddWallMolding, [void 0, e, t]);
            i.execute(a)
        }
}
};
e.exports = {

    checkContents: function(e) {

        var t,
        n = i(e);
        try {

            for (n.s(); !(t = n.n()).done;) {

                if (!t.value.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) return !1
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
return !0
},
clearAllWallBoards: function(e, t, n, i, a) {

    for (var r in e) {

        var l = e[r];
        s(l, t, n)  &&  (l.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  (i.push(l), a.set(l.ID, l.getHost()), o.Util.Content.removeContent(l)))
    }
},
clearOtherWallBoards: function(e, t, n, i, a, r) {

    for (var l in e) {

        var c = e[l];
        s(c, n, i)  &&  (c.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  c.ID  ! ==   t  &&  (a.push(c), r.set(c.ID, c.getHost()), o.Util.Content.removeContent(c)))
    }
},
clearAllWallBoardsInRoom: function(e) {

    var t = HSApp.App.getApp(),
    n = t.transManager;
    if (e  &&  e instanceof o.Model.Floor) {

        var i = [],
        a = t.floorplan;
        a.forEachContent((function(t) {

            if (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

                var n = c(t);
                n  &&  n.ID   == =  e.ID  &&  i.push(t)
            }
    }));
var r = HSApp.App.getApp().geometryManager.getFaceRoomInfo(e).wallFaces.faces,
l = n.startSession();
if (r.length)
for (var s in r) {

    var d = r[s];
    if (d instanceof o.Model.Face) {

        var p = [o.Model.MoldingTypeEnum.WallBoardWaistLine,
            o.Model.MoldingTypeEnum.WallBoardBaseboard];
        for (var g in p) u(d, p[g])
    }
}
var h = [];
a.forEachGroup((function(t) {

    (function(t) {

        if (!e) return !0;
        var n = t.getUniqueParent()  ||  HSApp.App.getApp().floorplan.scene.activeLayer,
        i = o.Util.Room.getRoomContentIn(t, n);
        return i  &&  i.ID   == =  e.ID
    })(t)  &&  !t.group  &&  h.push(t)
}));
for (var f = 0, m = h; f < m.length; f++) {

    var v = m[f],
    y = v.toFlatMemberList().find((function(e) {

        return e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
    }));
y  &&  i.push(v)
}
for (var A, C = [], S = 0, w = i; S < w.length; S++) {

    var _ = w[S];
    _.isContentValid()  &&  (A = n.createRequest(HSFPConstants.RequestType.DeleteProduct, [_]), C.push(A))
}
var M = new o.Transaction.Common.CompositeRequest(C);
n.commit(M),
l.commit()
}
},
getOpeningPaths: function(e, t, n, i, a) {

    var r = e.openings,
    s = [],
    c = function() {

        var c = r[u],
        d = c.XLength * c.XScale,
        p = a  ||  c.YLength * c.YScale,
        g = c.instanceOf(HSConstants.ModelClass.NgOpening) ? c.getPocket() : void 0;
        if (c.z > 0) return 0;
        if (c.ZSize < n) return 0;
        var h = {

            x: c.x,
            y: c.y,
            z: 0,
            rotation: c.rotation
        },
    f = g ? g.XSize : 0,
    m = e;
    if (g  &&  m instanceof o.Model.Face) {

        var v = m.roomInfos.length > 0;
        if (m.roomInfos.length > 0) {

            var y = g.parent instanceof o.Model.Opening ? g.parent.host : void 0;
            if (y instanceof o.Model.Wall) {

                var A = o.Util.Face.getFaceType(m),
                C = Object.values(y.leftFaces),
                S = Object.values(y.rightFaces),
                w = y.roomInfos.map((function(e) {

                    return e.faces
                })).flat();
            w.some((function(e) {

                return C.includes(e)
            }))  &&  w.some((function(e) {

            return S.includes(e)
        }))  &&  (v = "left"   == =  A)
}
}
var _ = "inner"   == =  g.side ? 0 : g.outerThickness  ||  0,
M = "outer"   == =  g.side ? 0 : g.thickness  ||  0,
b = v ? M : _;
g.parent instanceof o.Model.Hole  &&  (b = g.thickness),
f = b
}
var P = l(h, {

    x: -d / 2 - f,
    y: p / 2 + t / 2
}),
x = l(h, {

    x: d / 2 + f,
    y: p / 2 + t / 2
}),
E = l(h, {

    x: -d / 2 - f,
    y: -(p / 2 + t / 2)
}),
k = l(h, {

    x: d / 2 + f,
    y: -(p / 2 + t / 2)
}),
H = (new THREE.Vector3).addVectors(i[0].point, i[1].point).multiplyScalar(.5),
T = new THREE.Vector3(P.x + x.x, P.y + x.y, P.z + x.z).multiplyScalar(.5),
I = new THREE.Vector3(E.x + k.x, E.y + k.y, P.z + x.z).multiplyScalar(.5),
R = (new THREE.Vector3).subVectors(H, T).length(),
F = (new THREE.Vector3).subVectors(H, I).length(),
L = R < F ? P : E,
D = R < F ? x : k,
B = {

    point: new THREE.Vector3(L.x, L.y, L.z),
    isWallBoardPoint: !1,
    isOpeningPoint: !0
},
W = {

    point: new THREE.Vector3(D.x, D.y, D.z),
    isWallBoardPoint: !1,
    isOpeningPoint: !0
};
s.push([B, W])
};
for (var u in r) c();
return s
},
getCustomizedModelPaths: function(e, t, n) {

    var i = [];
    for (var a in e) {

        var r = e[a];
        if (r.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  &&  r instanceof o.Model.CustomizedModel) {

            if (r.z > 0) continue;
            var c = {

                x: r.x,
                y: r.y,
                z: 0,
                rotation: r.ZRotation
            };
        if (!s(r, t, n)) continue;
        var u = r.XLength * r.XScale,
        d = r.YLength * r.YScale,
        p = l(c, {

            x: -u / 2,
            y: d / 2,
            z: c.z
        }),
    g = l(c, {

        x: u / 2,
        y: d / 2,
        z: c.z
    }),
h = l(c, {

    x: -u / 2,
    y: -d / 2,
    z: c.z
}),
f = l(c, {

    x: u / 2,
    y: -d / 2,
    z: c.z
}),
m = (new THREE.Vector3).addVectors(t[0].point, t[1].point).multiplyScalar(.5),
v = new THREE.Vector3(p.x + g.x, p.y + g.y, p.z + g.z).multiplyScalar(.5),
y = new THREE.Vector3(h.x + f.x, h.y + f.y, h.z + f.z).multiplyScalar(.5),
A = (new THREE.Vector3).subVectors(m, v).length(),
C = (new THREE.Vector3).subVectors(m, y).length(),
S = A < C ? p : h,
w = A < C ? g : f;
i.push([{

        point: S,
        isWallBoardPoint: !1,
        isCusModelPoint: !0
    }, {

    point: w,
    isWallBoardPoint: !1,
    isCusModelPoint: !0
}])
}
}
return i
},
getWallBoardPaths: function(e, t, n) {

    var i = new THREE.Vector3(e[0].x, e[0].y, e[0].z),
    a = (new THREE.Vector3).addVectors(i, (new THREE.Vector3).copy(t).multiplyScalar(-n / 2));
    return [{

            point: (new THREE.Vector3).addVectors(i, (new THREE.Vector3).copy(t).multiplyScalar(n / 2)),
            isWallBoardPoint: !0
        },
    {

        point: a,
        isWallBoardPoint: !0
    }]
},
sortByDistance: function(e, t) {

    r(e, t)
},
segmentsFliter: function(e) {

    return e  &&  e.length ? (e[0].isWallBoardPoint  &&  e[1].isWallPoint  &&  (e = e.slice(2)), e[e.length - 1].isWallBoardPoint  &&  e[e.length - 2].isWallPoint  &&  (e = e.slice(0, e.length - 2)), e) : []
},
getVerticalVectorToWall: function(e, t) {

    var n = -(e[1].point.x - e[0].point.x) / (e[1].point.y - e[0].point.y - 1e-6),
    i = {

        x: (e[1].point.x + e[0].point.x) / 2,
        y: (e[1].point.y + e[0].point.y) / 2,
        z: (e[1].point.z + e[0].point.z) / 2
    },
a = {

    x: 0,
    y: i.y - n * i.x,
    z: i.z
},
o = (new THREE.Vector3).subVectors(a, i).normalize();
return GeLib.VectorUtils.isPointEqual(o, new THREE.Vector3(0, 0, 0))  &&  (o = new THREE.Vector3(a.x, a.y, a.z).normalize()),
GeLib.VectorUtils.isOnLeft(o, (new THREE.Vector3).copy(t))  ||  o.multiplyScalar(-1),
o
},
createPathSegments: function(e, t, n, i) {

    if (!e) return [];
    var a = e.innerPaths,
    o = e.contentPaths,
    l = e.openingPaths,
    s = e.customizedModelPaths;
    if (!a  ||  !a.length) return [];
    if (!a  ||  !a.length) return [];
    var c = [];
    if (c = c.concat([a[0]]), l  &&  l.length)
    for (var u = 0, d = l.length; u < d; u++) c = c.concat(l[u]);
    if (s  &&  s.length)
    for (var p = 0, g = s.length; p < g; p++) s[p][0].point = (new THREE.Vector3).addVectors(s[p][0].point, t),
    s[p][1].point = (new THREE.Vector3).addVectors(s[p][1].point, t),
    c = c.concat(s[p]);
    return c = (c = c.concat(o)).concat([a[1]]),
    r(c, i),
    c.forEach((function(e) {

        e.rotation = n
    })),
c
},
creatContentPositions: function(e, t, n, i) {

    if (e  &&  e.length  &&  n) {

        t  ||  (t = 0);
        for (var a = .1 * t, r = [], l = 0; l + 1 < e.length; l  +=  2) {

            var s = e[l],
            c = e[l + 1],
            u = new THREE.Vector2(s.point.x, s.point.y),
            d = new THREE.Vector2(c.point.x, c.point.y);
            if (!o.Util.Math.isSamePoint(u, d)) {

                var p = (new THREE.Vector2).subVectors(u, d).length(),
                g = (Math.ceil(p / t), new THREE.Vector3);
                if (s.isWallBoardPoint  ||  c.isWallBoardPoint) {

                    if (s.isWallBoardPoint)
                    for (var h = t / 2; h < p + .5 * t;) {

                        var f = (new THREE.Vector3).copy(n).multiplyScalar(h);
                        g = (new THREE.Vector3).addVectors(s.point, f),
                        r.push({

                            position: g,
                            rotation: s.rotation
                        }),
                    h  +=  t
                } else if (c.isWallBoardPoint)
            for (var m = t / 2; m < p + .5 * t;) {

                var v = (new THREE.Vector3).copy(n).multiplyScalar(-m);
                g = (new THREE.Vector3).addVectors(c.point, v),
                r.push({

                    position: g,
                    rotation: c.rotation
                }),
            m  +=  t
        }
} else {

var y = t / 2;
for (s.isConcaveConer ? (y = a, c.isConcaveConer  &&  (p + .5 * t - a) % t < a  &&  (y = 2 * a)) : c.isConcaveConer  &&  (y = (p - a) % (.5 * t)); y < p + .5 * t;) {

    var A = (new THREE.Vector3).copy(n).multiplyScalar(y);
    g = (new THREE.Vector3).addVectors(s.point, A),
    r.push({

        position: g,
        rotation: s.rotation
    }),
y  +=  t
}
}
}
}
return i  &&  r.forEach((function(e) {

    e.host = i
})),
r
}
},
getContentHostRoom: function(e) {

    return c(e)
},
getContentHostOriginRooms: function(e) {

    return function(e) {

        var t = e.getHost();
        if (t  &&  t instanceof o.Model.Face) return t.roomInfos.map((function(e) {

            return e.floors
        })).flat()
}(e)
},
getCurrentCowall: function(e, t, n) {

    var i;
    for (var a in e.children) {

        var o = e.children[a];
        if (t  &&  o.ID   == =  t.ID) {

            i = o;
            break
        }
    if (n  &&  o.ID   == =  n.ID) {

        i = o;
        break
    }
}
return i
},
duplicatePositionRm: function(e, t, n, i) {

    for (var a = [], o = new THREE.Line3(n[0].point, n[1].point), r = 0, l = e.length; r + 1 < l; r++) {

        var s = e[r],
        c = new THREE.Vector3(s.position.x, s.position.y, 0),
        u = e[r + 1],
        d = (new THREE.Vector3).subVectors(s.position, t).length(),
        p = (new THREE.Vector3).subVectors(s.position, u.position).length(),
        g = (new THREE.Vector3).subVectors(c, n[0].point).length(),
        h = (new THREE.Vector3).subVectors(c, n[1].point).length();
        if (!GeLib.LineUtils.isPointOnLineSegment(c, o)) {

            if (GeLib.MathUtils.larger(g, h)  &&  GeLib.MathUtils.largerOrEqual(h, i / 2, 1e-5)) continue;
            if (GeLib.MathUtils.larger(h, g)  &&  GeLib.MathUtils.largerOrEqual(g, i / 2, 1e-5)) continue
        }
    GeLib.MathUtils.smaller(d, i)  ||  GeLib.MathUtils.smaller(p, i)  ||  a.push(s)
}
return a.push(e[e.length - 1]),
a
}
}
}
