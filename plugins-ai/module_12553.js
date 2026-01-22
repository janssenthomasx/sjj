/**
 * Module: module_12553
 * Original ID: 12553
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.generateRoomData = function(e) {

    var t = e  ||  HSApp.App.getApp().selectionManager.selected()[0],
    n = function(e, t, n) {

        var i = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
        s = new o.Loop(function(e) {

            return e instanceof a.HSCore.Model.ParametricOpening ? e.pathSegments : r(e)
        }(n)).getAllCurves(),
    c = i ? s[0   == =  n.swing  ||  3   == =  n.swing ? 3 : 1].getDirection() : void 0,
    u = s.filter((function(t) {

        return t.isLine2d()  &&  e.some((function(e) {

            return o.MathAlg.CalculateOverlap.curve2ds(e, t, new o.Tolerance(.001, Math.PI / 180)).some((function(e) {

                return e.range1.getLength() > .01
            }))
    }))
})).map(l);
u.length > 0  &&  t.push({

    id: n.id,
    seekId: n.seekId,
    contentType: n.contentType.getTypeString(),
    outline: s.map(l),
    direction: null  ==  c ? void 0 : c.data,
    overlaps: u,
    height: 1e3 * n.ZSize,
    elevation: 1e3 * n.z
})
},
l = function(e) {

    return {

        start: {

            x: 1e3 * e.getStartPt().data[0],
            y: 1e3 * e.getStartPt().data[1]
        },
    end: {

        x: 1e3 * e.getEndPt().data[0],
        y: 1e3 * e.getEndPt().data[1]
    }
}
};
if (t) {

    var s = function(e) {

        for (var t = [], n = e.map((function(e) {

            return e.clone()
        })), a = 0; a < n.length; a++) {

        var i = n[a];
        if (i.getLength() > .01) t.push(i);
        else {

            var r = t[t.length - 1],
            l = i.getMidPt();
            if (r) {

                var s = r.getStartPt().distanceTo(l) < r.getEndPt().distanceTo(l) ? new o.Line2d(l, r.getEndPt()) : new o.Line2d(r.getStartPt(), l);
                t.pop(),
                t.push(s)
            } else {

            var c = n.length - 1,
            u = n[c];
            if (u) {

                var p = u.getStartPt().distanceTo(l) < u.getEndPt().distanceTo(l) ? new o.Line2d(l, u.getEndPt()) : new o.Line2d(u.getStartPt(), l);
                n[c] = p
            }
    }
var d = a   == =  n.length - 1 ? 0 : a + 1,
g = n[d];
if (g) {

    var f = g.getStartPt().distanceTo(l) < g.getEndPt().distanceTo(l) ? new o.Line2d(l, g.getEndPt()) : new o.Line2d(g.getStartPt(), l);
    n[d] = f
}
}
}
return t.length > 1 ? t : []
}(t.worldRawPath2d.outer);
if (s.length > 0) {

    var c,
    u = i(s),
    p = t.worldRawPath2d.holes,
    d = t.structureFaces,
    g = null   == =  (c = t.roomInfo)  ||  void 0   == =  c ? void 0 : c.spaceInfos;
    if (g) {

        var f = g.find((function(e) {

            return e.floors.includes(t)
        }));
    null  !=  f  &&  f.structureFaces  &&  (d = f.structureFaces)
}
d = d.filter((function(e) {

    var t;
    return !(null   == =  (t = e.faceInfo)  ||  void 0   == =  t  ||  !t.curve)
}));
var m = [],
h = [],
y = [],
v = [];
return d.forEach((function(e) {

    e.openings.forEach((function(e) {

        e instanceof a.HSCore.Model.Door  &&  !m.some((function(t) {

            return t.id   == =  e.id
        })) ? n(u, m, e, !0) : e instanceof a.HSCore.Model.Window  &&  !h.some((function(t) {

        return t.id   == =  e.id
    })) ? n(u, h, e) : e instanceof a.HSCore.Model.Hole  &&  !y.some((function(t) {

    return t.id   == =  e.id
}))  &&  n(u, y, e)
})), e.parametricOpenings.forEach((function(e) {

e instanceof a.HSCore.Model.ParametricOpening  &&  !v.some((function(t) {

    return t.id   == =  e.id
}))  &&  n(u, v, e)
}))
})),
{

    walls: u.map(l),
    roomHoles: p,
    doors: m,
    windows: h,
    holes: y,
    parametricOpenings: v,
    roomHeight: 1e3 * t.ceilingHeight3d
}
}
}
return
},
t.getContentOutline = r,
t.mergeCurves = i;
var a = n(635589),
o = n(815362);

function i(e) {

    for (var t = [], n = 0; n < e.length; n++) {

        var a = e[n],
        i = t.length - 1,
        r = t[i];
        if (r  &&  r.isLine2d()  &&  a.isLine2d()  &&  r.getDirection().isSameDirection(a.getDirection(), Math.PI / 180) ? t[i] = new o.Line2d(r.getStartPt(), a.getEndPt()) : t.push(a), n   == =  e.length - 1) {

            var l = t[0],
            s = t[t.length - 1];
            l.isLine2d()  &&  s.isLine2d()  &&  s.getDirection().isSameDirection(l.getDirection(), Math.PI / 180)  &&  (t.pop(), t[0] = new o.Line2d(s.getStartPt(), l.getEndPt()))
        }
}
return t
}

function r(e) {

    var t = [],
    n = {

        x: 0,
        y: 0
    },
o = a.HSCore.Util.Math.Vec2.fromCoordinate(e),
i = a.HSCore.Util.Math.rotatePointCW(n, {

    x: -e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e),
r = a.HSCore.Util.Math.rotatePointCW(n, {

    x: e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e);
return t[3] = i,
t[2] = r,
t[1] = {

    x: 2 * o.x - i.x,
    y: 2 * o.y - i.y
},
t[0] = {

    x: 2 * o.x - r.x,
    y: 2 * o.y - r.y
},
t
}
}
