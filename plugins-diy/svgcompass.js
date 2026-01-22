/**
 * Module: SvgCompass
 * Original ID: 823500
 * Exports: SvgLogo, SvgEntry, SvgEmptyEntry, SvgCompass
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgLogo = t.SvgEntry = t.SvgEmptyEntry = t.SvgCompass = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
d = n(183542),
u = a(n(345532)),
p = n(635589),
g = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362));

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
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
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.SvgLogo = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = m(this, t, [e, n]))._node = void 0,
        a._watermarkTexture = void 0,
        a._node = null,
        a
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "initialized",
        value: function() {

            var e = this;
            return new Promise((function(t, n) {

                var a, o = adskUser  &&  adskUser.checkBenefit("whiteLabel", "watermark")  ||  {
                },
            i = o.useful,
            r = o.payload,
            l = i  &&  (null  ==  r  ||  null   == =  (a = r.urls)  ||  void 0   == =  a ? void 0 : a[0]);
            l ? u.default.toDataURL(l, (function(n) {

                e._watermarkTexture = "watermark", u.default.get().setTexture(e._watermarkTexture, {

                    url: n,
                    width: 3,
                    height: 1
                }), t("done")
        })) : t(void 0)
}))
}
}, {

key: "build",
value: function() {

    var e = this._ctx.pageRoot();
    this._node = e.group().id("logo")
}
}, {

key: "draw",
value: function() {

    var e = this._ctx.pageSetting(),
    t = e.logo,
    n = e.fullWidth,
    a = e.fullHeight,
    o = e.floorplanSpan,
    i = t.src  ||  this._watermarkTexture  ||  ("ezhome"   == =  HSApp.Config.TENANT ? u.default.Constants.logo1 : u.default.Constants.logo2),
    r = u.default.get().lookup(i);
    if (r) {

        var l, s;
        r.width / r.height > t.sizeWidth / t.sizeHeight ? s = (l = t.sizeWidth) / r.width * r.height : l = (s = t.sizeHeight) / r.height * r.width;
        var c = n - o.right - l,
        d = a - o.bottom + 50;
        this._node.image(r.url).size(l, s).translate(c, d)
    }
}
}])
}(d.SvgBase),
t.SvgCompass = function(e) {

    function t() {

        var e;
        (0, i.default)(this, t);
        for (var n = arguments.length, a = new Array(n), o = 0; o < n; o++) a[o] = arguments[o];
        return (e = m(this, t, [].concat(a)))._node = void 0,
        e
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "initialized",
        value: function() {

            return new Promise((function(e, t) {

                e(void 0)
            }))
    }
}, {

key: "build",
value: function() {

    var e = this._ctx.pageRoot();
    this._node = e.group().id("compass")
}
}, {

key: "draw",
value: function() {

    var e = this._ctx.pageSetting(),
    t = e.compass,
    n = e.fullHeight,
    a = e.floorplanSpan,
    o = u.default.get().lookup(u.default.Constants.compass);
    if (o) {

        var i = a.left,
        r = n - a.bottom + 50;
        this._node.image(o.url).size(t.sizeWidth, t.sizeHeight).translate(i, r)
    }
}
}])
}(d.SvgBase);
var _ = t.SvgEntry = function(e) {

    function t(e, n) {

        var a,
        o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "";
        return (0, i.default)(this, t),
        (a = m(this, t, [e, n])).lang = o,
        a._node = void 0,
        a._data = void 0,
        a._doors = void 0,
        a
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "build",
        value: function() {

            this._node = this._ctx.layers().entry, this._data = this._svg(), this._doors = this._findEntryByGeo()
        }
}, {

key: "draw",
value: function() {

    if (this._data  &&  0  ! ==   this._doors.length)
    if (this._doors.length > 0) {

        this._node.svg(this._data);
        var e = this._ctx.pageSetting(),
        t = this._node.bbox(),
        n = this._ctx.layoutScale(),
        a = e.door.entryWidth / (t.width * n),
        o = e.door.entryHeight / (t.height * n),
        i = this._doors[0],
        r = i.pos,
        l = i.dir,
        s = this.modelToCanvas(r),
        c = s.x,
        d = s.y;
        this._node.center(c + l.x * a * 120, d - l.y * o * 100), this._node.scale(a, o)
    } else this._node.remove()
}
}, {

key: "_offset",
value: function(e, t, n) {

    var a = e.clone(),
    o = t.clone().multiplyScalar(n);
    return a.add(o), a
}
}, {

key: "_calcPos",
value: function(e, t, n) {

    var a = null;
    if (!e) return a;
    var o = e.topView;
    o  &&  !this._ctx._withPaint  ||  (o = "HSCore.Model.Hole");
    var i = u.default.get().lookupSvg(o);
    if (!i  &&  !(i = u.default.get().lookupSvg("HSCore.Model.Hole"))) return a;
    var r = this.unitScale(),
    l = e.getHost();
    if (!l) return a;
    var s = HSApp.Util.Wall.getWallNormalDir(l);
    p.HSCore.Util.Wall.isArcWall(l)  &&  (s = {

        x: e.x - l.cx,
        y: e.y - l.cy
    }), s = this.modelToCanvas(s), (s = GeLib.VectorUtils.toTHREEVector3(s)).normalize();
var c = e.XSize * r / 100,
d = (i.height - 20) * c,
g = l;
if (!g) return a;
var f = {

    x: e.x,
    y: e.y
};
f = this.modelToCanvas(f), f = GeLib.VectorUtils.toTHREEVector3(f);
var h = 0   == =  s.x ? n : t,
m = l.width * this.unitScale();
h  +=  m / 2, d = this._isOuter(l, g, e) ? d + h : h, a = this._offset(f, s, d);
var y = this._ctx.floorplanOutline(),
_ = this._offset(f, s, .6 * m);
return p.HSCore.Util.Math.isPointInPolygon(_, y)  &&  (s = s.clone().multiplyScalar(-1), a = this._offset(f, s, d)), a
}
}, {

key: "_isOuter",
value: function(e, t, n) {

    if (!e  ||  !t  ||  !n) return !1;
    if (p.HSCore.Util.Wall.isArcWall(e)) {

        var a = !(0   == =  n.swing  ||  3   == =  n.swing),
        o = t.reversed,
        i = !0   == =  e.clockwise;
        return o  &&  i  &&  (a = !a), a
    }
return function(e, t) {

    var n = THREE.Math.degToRad(e.rotation - t.rotation),
    a = p.HSCore.Util.Math.nearlyEquals(Math.cos(n), 1)  &&  (0   == =  t.swing  ||  3   == =  t.swing),
    o = p.HSCore.Util.Math.nearlyEquals(Math.cos(n), -1)  &&  (1   == =  t.swing  ||  2   == =  t.swing);
    return a  ||  o
}(t, n)
}
}, {

key: "_loopLoopIntersect",
value: function(e, t) {

    var n, a = this._adjustDoorLoop(e),
    o = a ? a.getAllCurves() : e.getAllCurves(),
    i = t.getAllCurves(),
    r = f(o);
    try {

        for (r.s(); !(n = r.n()).done;) {

            var l = n.value;
            l instanceof g.Line2d  &&  l.extendDouble(.05);
            var s, c = f(i);
            try {

                for (c.s(); !(s = c.n()).done;) {

                    var d = s.value,
                    u = g.MathAlg.PositionJudge.curveToCurve(l, d);
                    if (u   == =  g.MathAlg.CurveCuvePositonType.INTERSECT_IN  ||  u   == =  g.MathAlg.CurveCuvePositonType.INTERSECT_ON  ||  u   == =  g.MathAlg.CurveCuvePositonType.OVERLAP  ||  u   == =  g.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) return !0
                }
        } catch (e) {

        c.e(e)
    } finally {

    c.f()
}
}
} catch (e) {

r.e(e)
} finally {

r.f()
}
return !1
}
}, {

key: "_adjustDoorLoop",
value: function(e) {

    var t = new g.Polygon(new g.Loop(e)),
    n = g.MathAlg.PolygonOffset.execute(t, .01, !1).offsetPolygon.getLoops();
    if (0  ! ==   n.length) return n[0]
}
}, {

key: "_findEntryByGeo",
value: function() {

    var e = this,
    t = [],
    n = this._app.floorplan  ||  p.HSCore.Doc.getDocManager().activeDocument,
    a = n.scene.activeLayer.slabBuilder.getGlobalPaths(),
    o = [];
    n.scene.activeLayer.forEachWall((function(e) {

        o = o.concat(Object.values(e.openings).filter((function(e) {

            return e instanceof p.HSCore.Model.Door
        })))
}));
var i, r = function(t) {

    var n = void 0;
    return a.forEach((function(a) {

        var o = new g.Loop(a.outer),
        i = new g.Loop(t.bottomProfile);
        e._loopLoopIntersect(i, o)  &&  (n = e._calcEntryTextPos(t))
    })), n
},
l = f(o);
try {

    for (l.s(); !(i = l.n()).done;) {

        var s = r(i.value);
        s  &&  t.push(s)
    }
} catch (e) {

l.e(e)
} finally {

l.f()
}
return t
}
}, {

key: "_calcEntryTextPos",
value: function(e) {

    var t, n = new g.Loop(e.bottomProfile).getCentroidPoint(),
    a = null   == =  (t = e.hostFace)  ||  void 0   == =  t  ||  null   == =  (t = t.faceInfo)  ||  void 0   == =  t  ||  null   == =  (t = t.curve)  ||  void 0   == =  t ? void 0 : t.clone();
    if (!a  &&  e.host instanceof p.HSCore.Model.Wall) {

        var o = e.host,
        i = [];
        o.roomInfos.forEach((function(e) {

            return e.structureFaceInfos.outer.forEach((function(e) {

                return i.push(e.curve)
            }))
    }));
var r = e.bottomProfile.findIndex((function(e) {

    return i.find((function(t) {

        var n = g.MathAlg.CalculateOverlap.curve2ds(e, t);
        return n.length > 0  &&  !p.HSCore.Util.Math.isZero(n[0].range1.getLength())
    }))
}));
r = -1   == =  r ? 0 : r, a = e.bottomProfile[r]
}
return [1, 2].includes(e.swing)  &&  e.host instanceof p.HSCore.Model.Wall  &&  (a = p.HSCore.Util.TgWall.makeByOffseted(a, -e.host.width).reverse()), {

    pos: a.getProjectedPtBy(n),
    dir: a.getTangentAt(a.getParamAt(n)).vecRotate(-Math.PI / 2).normalize()
}
}
}, {

key: "_findEntry",
value: function() {

    var e = null,
    t = new Map;
    return this._app.floorplan.forEachRoom((function(n) {

        e  ||  n.forEachWall((function(e) {

            t.has(e.ID) ? t.set(e.ID, t.get(e.ID) + 1) : t.set(e.ID, 1)
        }))
})), this._app.floorplan.forEachRoom((function(n) {

e  ||  n.forEachWall((function(n) {

    t.has(n.ID)  &&  1   == =  t.get(n.ID)  &&  !e  &&  (e = Object.values(n.openings).find((function(e) {

        return e instanceof p.HSCore.Model.Door
    })))
}))
})), e
}
}, {

key: "_svg",
value: function() {

    var e = "";
    switch (this.lang) {

        case "en_US":
        e = "english";
        break;
        case "zh_CN":
        e = "chinese"
    }
if (e  ||  ("ezhome"   == =  HSApp.Config.TENANT ? e = "chinese" : "fp"   == =  HSApp.Config.TENANT  &&  (e = "english")), "chinese"   == =  e) {

    return '\n <g><rect style="fill:#FFFFFF;
    fill-opacity:0" x="0" width="116.4" height="56.4"/></g>\n <g>\n <path style="fill:#6D6D6D;
    " d="M58.985, 35.183C49.701, 16.077, 41.511, 4.335, 34.415-0.036l-6.552, 4.505\n c5.733, 3.826, 10.916, 9.828, 15.562, 18.019C35.779, 51.705, 21.446, 72.859, 0.426, 85.964c2.182, 2.182, 4.095, 4.639, 5.733, 7.371\n c21.295-14.742, 35.487-34.943, 42.59-60.608c0.544, 0.55, 1.088, 1.504, 1.638, 2.866c0.819, 1.37, 1.363, 2.457, 1.638, 3.276\n C63.76, 66.173, 77.14, 84.051, 92.157, 92.515l6.962-8.6C84.376, 78.182, 70.996, 61.942, 58.985, 35.183z"/>\n <path style="fill:#6D6D6D;
    " d="M114.679, 8.564v83.132h8.19v-9.01h62.655v9.01h8.19V8.564H114.679z M185.525, 75.315H122.87V16.344\n h62.655V75.315z"/>\n </g>'
}
if ("english"   == =  e) {

    return '\n <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\n <path d="M24.5447761, 39.590604 L24.5447761, 33.0302013 L7.49502488, 33.0302013 L7.49502488, 22.3053691 L22.3706468, 22.3053691 L22.3706468, 16.0872483 L7.49502488, 16.0872483 L7.49502488, 6.5033557 L23.5149254, 6.5033557 L23.5149254, 0 L0, 0 L0, 39.590604 L24.5447761, 39.590604 Z M39.0199005, 39.590604 L39.0199005, 19.0536913 C40.3358209, 15.1744966 42.9104478, 14.147651 46.5721393, 14.147651 C50.920398, 14.147651 51.8930348, 16.1442953 51.8930348, 20.4798658 L51.8930348, 39.590604 L59.0447761, 39.590604 L59.0447761, 18.4832215 C59.0447761, 11.9228188 56.5273632, 8.2147651 48.7462687, 8.2147651 C44.4552239, 8.2147651 40.7935323, 9.46979866 39.0199005, 12.6644295 L39.0199005, 8.7852349 L31.8681592, 8.7852349 L31.8681592, 39.590604 L39.0199005, 39.590604 Z M78.3830846, 39.9328859 C79.699005, 39.9328859 81.0149254, 39.8187919 82.2164179, 39.647651 L82.2164179, 34 C81.358209, 34.2281879 80.5, 34.2852349 79.4129353, 34.2852349 C76.2089552, 34.2852349 75.579602, 33.3154362 75.579602, 29.3221477 L75.579602, 14.4899329 L82.3880597, 14.4899329 L82.3880597, 8.7852349 L75.579602, 8.7852349 L75.579602, 1.48322148 L68.4278607, 1.48322148 L68.4278607, 8.7852349 L64.1368159, 8.7852349 L64.1368159, 14.4899329 L68.4278607, 14.4899329 L68.4278607, 29.8926174 C68.4278607, 37.9932886 71.0024876, 39.9328859 78.3830846, 39.9328859 Z M95.1467662, 39.590604 L95.1467662, 21.2785235 C96.2338308, 15.9731544 100.238806, 14.6040268 104.072139, 14.6040268 L104.81592, 14.6040268 L105.044776, 8.2147651 L104.415423, 8.2147651 C100.810945, 8.2147651 96.9776119, 9.24161074 95.1467662, 14.3187919 L95.1467662, 8.7852349 L87.9950249, 8.7852349 L87.9950249, 39.590604 L95.1467662, 39.590604 Z M110.365672, 51 C120.606965, 51 123.753731, 47.2348993 127.415423, 37.3657718 L138, 8.7852349 L130.447761, 8.7852349 L122.895522, 31.9463087 L122.552239, 31.9463087 L114.485075, 8.7852349 L106.589552, 8.7852349 L118.776119, 39.4194631 C117.631841, 43.0704698 115.629353, 44.8389262 110.365672, 44.8389262 L110.365672, 51 Z" id="Entry" fill="#6D6D6D" fill-rule="nonzero"></path>\n </g>'
}
return "\n <g></g>"
}
}])
}(d.SvgBase);
t.SvgEmptyEntry = function(e) {

    function t() {

        return (0, i.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "_findEntry",
        value: function() {
        }
}])
}(_)
}
