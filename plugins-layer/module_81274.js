/**
 * Module: module_81274
 * Original ID: 81274
 */

e => {

    function t(e, t) {

        var i = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!i) {

            if (Array.isArray(e)  ||  (i = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return n(e, t);
                    var i = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  i  &&  e.constructor  &&  (i = e.constructor.name), "Map"   == =  i  ||  "Set"   == =  i ? Array.from(e) : "Arguments"   == =  i  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? n(e, t) : void 0
            }
    }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

    i  &&  (e = i);
    var a = 0,
    r = function() {
    };
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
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
s = !0,
l = !1;
return {

    s: function() {

        i = i.call(e)
    },
n: function() {

    var e = i.next();
    return s = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        s  ||  null  ==  i.return  ||  i.return()
    } finally {

    if (l) throw o
}
}
}
}

function n(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
var i = {

    pointSelect: function(e, t, n) {

        var i = !0   == =  t,
        a = HSApp.App.getApp().selectionManager,
        r = a.getCurrentFilter();
        r  &&  (e = r.filter(e, n));
        var o = a.hasSelected(e),
        s = a.selected();
        i ? e  &&  o ? a.unselect(e) : e  &&  a.select(e, n) : (a.unselectAll(), e  &&  (s.length > 0  &&  o ? s.forEach((function(e) {

            a.select(e, n)
        })) : a.select(e, n)))
},
toTHREECurve: function(e) {

    var t = GeLib.VectorUtils.toTHREEVector3(e.from),
    n = GeLib.VectorUtils.toTHREEVector3(e.to);
    return new THREE.Line3(t, n)
},
splitEdgeByPoints: function(e, t, n) {

    var i = .001,
    a = [];
    if (e.length < i) return a;
    var r = e.coedge;
    if (!r) return a;
    var o = this.toTHREECurve(e),
    s = [];
    if (t.forEach((function(t) {

        if (!HSCore.Util.Math.isSamePoint(t, e.from)  &&  !HSCore.Util.Math.isSamePoint(t, e.to)) {

            var n, i = GeLib.VectorUtils.toTHREEVector3(t);
            (n = o instanceof THREE.ArcCurve ? GeLib.ArcUtils.getParameter(o, i) : o.closestPointToPointParameter(i)) > 0  &&  n < 1  &&  s.push({

                point: t,
                lerp: n
            })
    }
})), 0   == =  s.length) return a;
s.push({

    point: e.to,
    lerp: 1
});
var l = [];
if (s.forEach((function(e) {

    for (var t = !1, n = 0; n < l; n++) {

        var a = l[n];
        if (Math.abs(a.lerp - e.lerp) < i) {

            t = !0;
            break
        }
}
t  ||  l.push(e)
})), l.length < 2) return a;
var u = (l = l.sort((function(e, t) {

    return e.lerp - t.lerp
})))[0].point;
e.to = n ? HSCore.Mode.Vertex.create(u.x, u.y) : u;
for (var c = 0; c < l.length - 1; c++) {

    var d = l[c].point,
    p = l[c + 1].point;
    if (!(HSCore.Util.Math.getDistance(d, p) < i)) {

        n  &&  (d = n.create(d.x, d.y), p = n.create(p.x, p.y));
        var f = HSCore.Model.Edge.create(d, p);
        HSCore.Model.CoEdge.createFromEdge(f);
        r.partner  &&  HSCore.Model.CoEdge.createFromEdge(f),
        l[c].newEdge = f,
        a.push(f)
    }
}
var h = function(e, t) {

    if (e  &&  t) {

        var n = e.parents[Object.keys(e.parents)[0]];
        n  &&  (e.to   == =  t.from ? (e.next  &&  (e.next.prev = t), e.next = t) : e.from   == =  t.to ? (e.prev  &&  (e.prev.next = t), e.prev = t) : e.to   == =  t.to ? (t.reversed = !t.reversed, e.next  &&  (e.next.prev = t), e.next = t) : e.from   == =  t.from  &&  (t.reversed = !t.reversed, e.prev  &&  (e.prev.next = t), e.prev = t)),
        n  &&  n.addChild(t)
    }
},
g = e;
return a.forEach((function(e) {

    ! function(e, t) {

        HSCore.Util.Math.isSamePoint(e.to, t.from)  &&  e.to  ! ==   t.from ? t.from = e.to : HSCore.Util.Math.isSamePoint(e.from, t.to)  &&  e.from  ! ==   t.to ? t.to = e.from : HSCore.Util.Math.isSamePoint(e.from, t.from)  &&  e.from  ! ==   t.from ? t.from = e.from : HSCore.Util.Math.isSamePoint(e.to, t.to)  &&  e.to  ! ==   t.to  &&  (t.to = e.to), h(e.coedge, t.coedge), h(e.coedge.partner, t.coedge.partner)
    }(g, e), g = e
})),
a
},
getParentEdges: function(e) {

    var t = [];
    for (var n in e.parents) {

        var i = e.parents[n];
        !t.includes(i)  &&  i instanceof HSCore.Model.Edge ? t.push(i) : assert(!1, "inconsistency data")
    }
return t
},
replace: function(e, t) {

    e  ! ==   t  &&  this.getParentEdges(e).forEach((function(n) {

        n.from   == =  e ? n.from = t : n.to   == =  e  &&  (n.to = t)
    }))
},
tryMergeVertexOnLoop: function(e) {

    var t = this.getParentEdges(e);
    if (2  ! ==   t.length) return !1;
    var n = HSCore.Util.Loop.getVertexLoops(e),
    i = (t[0], t[1]);
    i.from   == =  e ? this.replace(i.from, i.to) : i.to   == =  e  &&  this.replace(i.to, i.from);
    var a = [];
    return a.push(i.coedge),
    i.coedge.partner  &&  a.push(i.coedge.partner),
    a.forEach((function(e) {

        for (var t in e.parents) {

            e.parents[t].removeCoEdge(e)
        }
})),
n.forEach((function(e) {

    assert(e.validate())
})),
!0
},
updateVerticesAssociateToWalls: function(e, n) {

    var i = function(e, t) {

        var n = !1;
        if (HSCore.Util.Wall.isArcWall(t)) {

            var i = WallUtil.toArcCurve(t);
            n = GeLib.ArcUtils.isPointOnArc(i, e)
        } else {

        var a = new THREE.Line3(GeLib.VectorUtils.toTHREEVector3(t.from), GeLib.VectorUtils.toTHREEVector3(t.to));
        n = GeLib.LineUtils.isPointOnLineSegment(e, a)
    }
return n
},
a = {
};
n.forEach((function(e) {

    a[e.from.ID] = e.from, a[e.to.ID] = e.to
}));
var r = HSApp.App.getApp();
e.forEach((function(e) {

    for (var o, s, l = 0, u = Object.values(a); l < u.length; l++) {

        var c = u[l];
        if (HSCore.Util.Math.isSamePoint(e, c)) {

            o = c;
            break
        }
}
var d, p = GeLib.VectorUtils.toTHREEVector3(e),
f = t(n);
try {

    for (f.s(); !(d = f.n()).done;) {

        var h = d.value;
        if (i(p, h)) {

            s = h;
            break
        }
}
} catch (e) {

f.e(e)
} finally {

f.f()
}
var g = r.associationManager.getEntityByTarget(e);
g  &&  (g   == =  o  ||  g   == =  s  ||  r.associationManager.removeAssociation(g.ID, e)), o ? r.associationManager.addAssociation(o, e, HSConstants.ModelClass.PointOnPointAssociation) : s  &&  r.associationManager.addAssociation(s, e, HSConstants.ModelClass.PointOnLineAssociation)
}))
},
updateVerticesAssociationToLayerWalls: function(e, n) {

    var i,
    a = new Map,
    r = t(n);
    try {

        var o = function() {

            var n = i.value,
            r = Object.values(n.walls),
            o = HSCore.Util.Wall.getWallsPoints(r);
            e.forEach((function(e) {

                if (!a.get(e)) {

                    var n, i = t(o);
                    try {

                        for (i.s(); !(n = i.n()).done;) {

                            var s = n.value;
                            if (HSCore.Util.Math.isSamePoint(e, s)) return void a.set(e, s)
                        }
                } catch (e) {

                i.e(e)
            } finally {

            i.f()
        }
    for (var l = 0, u = r; l < u.length; l++) {

        var c = u[l];
        if (HSCore.Util.Wall.isPointOnWall(c, e)) return void a.set(e, c)
    }
}
}))
};
for (r.s(); !(i = r.n()).done;) o()
} catch (e) {

r.e(e)
} finally {

r.f()
}
var s,
l = HSApp.App.getApp().associationManager,
u = t(e);
try {

    for (u.s(); !(s = u.n()).done;) {

        var c = s.value,
        d = l.getEntityByTarget(c, !1),
        p = a.get(c);
        d  ! ==   p  &&  (d  &&  l.removeAssociation(d.ID, c), p  &&  (p instanceof HSCore.Model.Vertex ? l.addAssociation(p, c, HSConstants.ModelClass.PointOnPointAssociation) : p.instanceOf(HSConstants.ModelClass.NgWall)  &&  l.addAssociation(p, c, HSConstants.ModelClass.PointOnLineAssociation)))
    }
} catch (e) {

u.e(e)
} finally {

u.f()
}
},
adjustCamera: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = HSApp.App.getApp(),
    n = t.floorplan,
    i = n.active_camera;
    if (i.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson) {

        var a = n.scene.getLayerAltitude(n.scene.activeLayer);
        this.adjustCameraInFirstPersonMode(i, a)
    } else if (i.type   == =  HSCore.Model.CameraTypeEnum.OrbitView) {

    var r = 0,
    o = 0,
    s = void 0;
    e ? (s = n.scene.rootLayer.bound, r = (o = n.scene.getLayerAltitude(n.scene.lastLayer)) / 2) : (s = n.scene.activeLayer.bound, r = o = n.scene.getLayerAltitude(n.scene.activeLayer));
    var l = t.pluginManager.getPlugin("hsw.plugin.render.Plugin");
    l  &&  HSFPConstants.Environment.Render   == =  t.activeEnvironmentId  &&  "3"   == =  l.getImageType() ? this.adjustCameraInOrbitRenderMode(s, i, o) : this.adjustCameraInOrbitViewMode(s, i, o, r)
} else if (i.type   == =  HSCore.Model.CameraTypeEnum.OrthView) {

var u = n.scene.getLayerAltitude(n.scene.activeLayer),
c = n.scene.activeLayer.height;
this.adjustCameraInOrthViewMode(i, u, c)
}
},
adjustCameraInOrthViewMode: function(e, t, n) {

    e.z = n / 2 + t,
    e.target_z = e.z
},
adjustCameraInFirstPersonMode: function(e, t) {

    e.z = HSConstants.Constants.FIRSTPERSON_CAMERA_TARGETPOINT_HEIGHT + t
},
adjustCameraInOrbitViewMode: function(e, t, n, i) {

    if (e  &&  e.isValid()) {

        var a = e.left + .5 * e.width,
        r = e.top + .5 * e.height,
        o = e.left - e.width,
        s = e.top - e.height,
        l = new THREE.Vector2(a - o, r - s).length(),
        u = {

            px: t.x,
            py: t.y,
            pz: t.z,
            target_x: t.target_x,
            target_y: t.target_y,
            target_z: t.target_z,
            pitch: t.pitch
        },
    c = {

        px: o,
        py: s,
        pz: n + l,
        target_x: a,
        target_y: r,
        target_z: i,
        pitch: -45
    };
new TWEEN.Tween(u).to(c, 1e3).easing(TWEEN.Easing.Quadratic.Out).onUpdate((function() {

    t.x = this.px, t.y = this.py, t.z = this.pz, t.target_x = this.target_x, t.target_y = this.target_y, t.target_z = this.target_z, t.pitch = this.pitch
})).start()
}
},
adjustCameraInOrbitRenderMode: function(e, t, n) {

    var i = e.left + .5 * e.width,
    a = e.top + .5 * e.height,
    r = e.left - e.width,
    o = e.top - e.height,
    s = new THREE.Vector2(i - r, a - o).length(),
    l = {

        px: t.x,
        py: t.y,
        pz: t.z,
        target_x: t.target_x,
        target_y: t.target_y,
        target_z: t.target_z,
        pitch: t.pitch
    },
u = {

    px: t.x,
    py: t.y,
    pz: n + s,
    target_x: t.target_x,
    target_y: t.target_y,
    target_z: t.target_z,
    pitch: t.pitch
};
new TWEEN.Tween(l).to(u, 1e3).easing(TWEEN.Easing.Quadratic.Out).onUpdate((function() {

    t.x = this.px, t.y = this.py, t.z = this.pz, t.target_x = this.target_x, t.target_y = this.target_y, t.target_z = this.target_z, t.pitch = this.pitch
})).start()
},
parseURL: function(e) {

    return "plugin/layeredit/res/ImgLayerEdit/" + e
}
};
e.exports = {

    Util: i
}
}
