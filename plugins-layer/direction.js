/**
 * Module: Direction
 * Original ID: 998242
 * Exports: UIUtil, Direction
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UIUtil = t.Direction = void 0;
var a = i(n(797560)),
r = i(n(592136)),
o = n(815362),
s = n(635589),
l = ["sortedPoints",
    "directions",
    "intersectInfos"],
u = ["position",
    "directions"],
c = ["strategyInfos"],
d = ["strategyHandler"];

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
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
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function h(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function g(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var y = t.Direction = function(e) {

    return e[e.topRight = 0] = "topRight",
    e[e.bottomRight = 1] = "bottomRight",
    e[e.topLeft = 2] = "topLeft",
    e[e.bottomLeft = 3] = "bottomLeft",
    e
}({
}),
v = t.UIUtil = {

    autoFitMenuHandler: function(e, t, n) {

        var i = n.maxContainer,
        a = n.strategyInfos,
        r = n.collisionInfos,
        s = n.selectedLoop,
        l = v.getElementLoop(i),
        u = v.getDomSize(t),
        c = s.getAllPoints(),
        d = 0  ! ==   c.length,
        p = [],
        f = r;
        if (d) {

            var h = {

                key: "selection",
                loop: new o.Loop(c)
            };
        p = v.sortedPoints(c),
        f = [h].concat(r)
    }
return a  ||  (a = [{

        offset: new o.Vector2(10, 10),
        directions: [y.topRight, y.bottomRight, y.topLeft, y.bottomLeft],
        collisionInfos: f,
        strategyHandler: v.strategyHandlers.collisionIntersect,
        disable: !d
    }, {

    directions: [y.topRight, y.bottomRight, y.topLeft, y.bottomLeft],
    collisionInfos: f.filter((function(e) {

        return !["ThumbnailView", "RightPropertyBar", "PropertyBar"].includes(e.key)
    })),
strategyHandler: v.strategyHandlers.partCollisionIntersect,
disable: !d
}, {

offset: new o.Vector2(50, 50),
directions: [y.topRight, y.bottomRight, y.topLeft, y.bottomLeft],
position: new o.Vector2(e),
collisionInfos: f,
strategyHandler: v.strategyHandlers.mouseCollisionIntersect
}, {

offset: new o.Vector2(10, 30),
position: new o.Vector2(e),
strategyHandler: v.strategyHandlers.mousePos
}]),
v.applyAutoFitMenuStrategy({

    sortedPoints: p,
    menuSize: u,
    maxContainerLoop: l,
    strategyInfos: a
})
},
getActiveViewWithEnvironment: function() {

    var e,
    t,
    n = HSApp.App.getApp();
    return n.is2DViewActive() ? (null   == =  (e = (t = n.activeEnvironment).getCanvas2d)  ||  void 0   == =  e ? void 0 : e.call(t))  ||  n.getActive2DView() : n.activeView
},
getSelectionLoop: function(e) {

    var t = HSApp.App.getApp(),
    n = v.getActiveViewWithEnvironment(),
    i = [];
    if (e instanceof s.HSCore.Model.Face) e.forEachVertex((function(e) {

        var t = n.modelPointToScreen(e);
        i.push(new o.Vector2(t))
    }));
else if (e instanceof s.HSCore.Model.Light) i = v.get3DContentScreenPts(e);
else if (e instanceof s.HSCore.Model.Content  ||  e instanceof s.HSCore.Model.CustomizedPMInstanceModel) {

    if (t.is2DViewActive()  &&  e.bound) {

        var a = new o.Loop(e.outline);
        e instanceof s.HSCore.Model.Opening ? a = new o.Loop(e.bottomProfile) : e instanceof s.HSCore.Model.ParametricOpening  &&  (a = new o.Loop(e.pathSegments)),
        a.getAllPoints().forEach((function(e) {

            var t = n.modelPointToScreen(e);
            i.push(new o.Vector2(t))
        }))
} else i = v.get3DContentScreenPts(e)
} else if (e instanceof HSApp.ExtraordinarySketch2d.InteractiveModel) {

var r = e.srcModel;
r instanceof s.HSCore.Model.ExtraordinaryFace2d ? r.outerLoop.toMathLoop().getAllPoints().forEach((function(e) {

    var t = n.modelPointToScreen(e);
    i.push(new o.Vector2(t))
})) : r instanceof s.HSCore.Model.ExtraordinaryEdge  &&  r.curve.toMathCurve().discrete().forEach((function(e) {

var t = n.modelPointToScreen(e);
i.push(new o.Vector2(t))
}))
}
return new o.Loop(i)
},
strategyHandlers: {

    collisionIntersect: function(e) {

        for (var t = e.sortedPoints, n = e.directions, i = e.intersectInfos, a = (0, r.default)(e, l), o = 0; o < t.length; o++)
        for (var s = 0; s < n.length; s++) {

            var u = t[o],
            c = n[s],
            d = v.getValidPoint(g({

                pt: u,
                dir: c,
                intersectInfos: i
            }, a));
        if (d) return d
    }
return null
},
partCollisionIntersect: function(e) {

    for (var t = e.collisionInfos, n = e.intersectInfos, i = t.map((function(e) {

        return e.key
    })), a = 0, r = n.length; a < r; a++) {

    var o = n[a],
    s = o.key,
    l = o.loop;
    if (!i.includes(s))
    if (!v.checkLoopCollision(l, t).isIntersect) return l.getAllPoints()[0]
}
return null
},
mouseCollisionIntersect: function(e) {

    for (var t = e.position, n = e.directions, i = (0, r.default)(e, u), a = 0; a < n.length; a++) {

        var o = t,
        s = n[a],
        l = v.getValidPoint(g({

            pt: o,
            dir: s
        }, i));
    if (l) return l
}
return null
},
mousePos: function(e) {

    var t = e.position,
    n = e.offset,
    i = e.maxContainerLoop,
    a = e.menuSize,
    r = i.getBoundingBox().max,
    o = r.x - a.width - t.x - 12,
    s = r.y - a.height - t.y - 12,
    l = {

        x: o < 0 ? o : n.x,
        y: s < 0 ? s : n.y
    };
return t.added(l)
}
},
applyAutoFitMenuStrategy: function(e) {

    for (var t = e.strategyInfos, n = (0, r.default)(e, c), i = [], a = 0, o = (t = t.filter((function(e) {

        return !e.disable
    }))).length; a < o; a++) {

    var s = t[a],
    l = s.strategyHandler,
    u = (0, r.default)(s, d),
    p = l(g(g(g({
    }, n), u), {
}, {

intersectInfos: i
}));
if (p) return {

    left: p.x,
    top: p.y
}
}
return null
},
getValidPoint: function(e) {

    var t = e.pt,
    n = e.dir,
    i = e.offset,
    a = void 0   == =  i ? new o.Vector2 : i,
    r = e.menuSize,
    s = e.maxContainerLoop,
    l = e.collisionInfos,
    u = e.intersectInfos,
    c = v.getDomLoopByDirection(t, r, n),
    d = v.getPtByOffset(t, n, a),
    p = v.getDomLoopByDirection(d, r, n);
    if (!(o.MathAlg.PositionJudge.loopToLoop(p, s)   == =  o.MathAlg.LoopLoopPositonType.IN)) return null;
    if (l  &&  l.length > 0) {

        var f = l[0].loop;
        if (o.MathAlg.PositionJudge.ptToLoop(d, f).type  ! ==   o.MathAlg.PtLoopPositonType.OUT) return null;
        var h = v.checkLoopCollision(p, l),
        g = h.isIntersect,
        y = h.key;
        if (g  &&  y) return u  &&  u.push({

            key: y,
            loop: c
        }),
    null
}
return p.getAllPoints()[0]
},
sortedPoints: function(e) {

    return e.sort((function(e, t) {

        return s.HSCore.Util.Math.nearlyEquals(e.x, t.x) ? e.y - t.y : t.x - e.x
    })),
e
},
getDomLoopByDirection: function(e, t, n) {

    var i = t.width,
    a = t.height,
    r = new o.Loop([{

            x: 0,
            y: 0
        }, {

        x: i,
        y: 0
    }, {

    x: i,
    y: a
}, {

x: 0,
y: a
}]),
s = new o.Vector2;
switch (n) {

    case y.topRight:
    s = new o.Vector2(0, -a);
    break;
    case y.topLeft:
    s = new o.Vector2(-i, -a);
    break;
    case y.bottomLeft:
    s = new o.Vector2(-i, 0)
}
return r.translate(s.added(e))
},
getPtByOffset: function(e, t, n) {

    var i = n,
    a = n.x,
    r = n.y;
    switch (t) {

        case y.topRight:
        i = new o.Vector2(a, -r);
        break;
        case y.topLeft:
        i = new o.Vector2(-a, -r);
        break;
        case y.bottomLeft:
        i = new o.Vector2(-a, r)
    }
return e.added(i)
},
checkLoopCollision: function(e, t) {

    for (var n = 0, i = t.length; n < i; n++) {

        var a = t[n],
        r = a.key,
        s = a.loop;
        if (o.MathAlg.PositionJudge.loopToLoop(e, s)  ! ==   o.MathAlg.LoopLoopPositonType.OUT) return {

            key: r,
            isIntersect: !0
        }
}
return {

    isIntersect: !1
}
},
getDomSize: function(e) {

    var t = e.getBoundingClientRect(),
    n = t.height;
    return {

        width: t.width,
        height: n
    }
},
getCollisionInfo: function(e) {

    var t,
    n = HSApp.App.getApp().layoutMgr,
    i = [],
    a = p(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var r = t.value,
            s = n.getPosition(r);
            if (0  ! ==   Object.keys(s).length  &&  "none"  ! ==   s.display) {

                var l = new o.Loop([{

                        x: s.left,
                        y: s.top
                    }, {

                    x: s.left,
                    y: s.top + s.height
                }, {

                x: s.left + s.width,
                y: s.top + s.height
            }, {

            x: s.left + s.width,
            y: s.top
        }]);
i.push({

    key: r,
    loop: l
})
}
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
},
getElementLoop: function(e) {

    var t = e.getBoundingClientRect(),
    n = t.top,
    i = t.left,
    a = t.bottom,
    r = t.right;
    return new o.Loop([{

            x: i,
            y: n
        }, {

        x: i,
        y: a
    }, {

    x: r,
    y: a
}, {

x: r,
y: n
}])
},
get3DContentScreenPts: function(e) {

    var t = HSApp.App.getApp().floorplan,
    n = v.getActiveViewWithEnvironment(),
    i = t.scene.getLayerAltitude(t.scene.activeLayer),
    a = v.getMatrix4FromContent(e),
    r = [new THREE.Vector3(-.5, -.5, -.5),
        new THREE.Vector3(.5, -.5, -.5),
        new THREE.Vector3(.5, .5, -.5),
        new THREE.Vector3(-.5, .5, -.5),
        new THREE.Vector3(-.5, -.5, .5),
        new THREE.Vector3(.5, -.5, .5),
        new THREE.Vector3(.5, .5, .5),
        new THREE.Vector3(-.5, .5, .5)],
    l = new THREE.Vector3(0, 0, e.ZSize / 2 + i),
    u = new THREE.Vector3(0, 0, .5),
    c = e.getProxyObject()  ||  e instanceof s.HSCore.Model.NCustomizedParametricModel,
    d = r.map((function(e) {

        c ? e.add(u).applyMatrix4(a) : e.applyMatrix4(a).add(l);
        var t = n.modelPointToScreen(e);
        return new o.Vector2(t)
    }));
return v.melKMan(d)
},
getMatrix4FromContent: function(e) {

    var t = e.x,
    n = e.y,
    i = e.z,
    a = e.XRotation,
    r = e.YRotation,
    o = e.ZRotation,
    s = e.XSize,
    l = e.YSize,
    u = e.ZSize,
    c = new THREE.Vector3(t, n, i),
    d = (new THREE.Quaternion).setFromEuler(new THREE.Euler(-a * THREE.Math.DEG2RAD, -r * THREE.Math.DEG2RAD, -o * THREE.Math.DEG2RAD)),
    p = new THREE.Vector3(s, l, u),
    f = new THREE.Matrix4;
    return f.compose(c, d, p),
    f
},
melKMan: function(e) {

    var t = function(e, t, n) {

        return (t.x - e.x) * (n.y - e.y) - (n.x - e.x) * (t.y - e.y)
    };
e.sort((function(e, t) {

    return e.x - t.x
}));
var n,
i = [],
a = [],
r = p(e);
try {

    for (r.s(); !(n = r.n()).done;) {

        for (var o = n.value; i.length  >=  2  &&  t(i[i.length - 2], i[i.length - 1], o)  <=  0;) i.pop();
        i.push(o)
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
for (var s = e.length - 1; s  >=  0; s--) {

    for (var l = e[s]; a.length  >=  2  &&  t(a[a.length - 2], a[a.length - 1], l)  <=  0;) a.pop();
    a.push(l)
}
return i.pop(),
a.pop(),
i.concat(a)
}
}
}
