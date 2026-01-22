/**
 * Module: module_601550
 * Original ID: 601550
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(518193);

function u(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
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
var a,
r = !0,
s = !1;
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

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        a = p(this, t, [e, n, i]),
        i.signalMoveSnapped ? a.signalHook.listen(i.signalMoveSnapped, a.onReceive) : i.current  &&  (i.current.content instanceof HSCore.Model.Beam  ||  HSCore.Util.Content.isCeilingLight(i.current.content))  &&  i.current.signalMoveSnapped  &&  a.signalHook.listen(i.current.signalMoveSnapped, a.onReceive),
        a
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onReceive",
        value: function(e) {

            if (this.reset(), e  &&  e.data) {

                var t = e.data,
                n = [],
                i = !1;
                t.length > 1  &&  t.forEach((function(e) {

                    if (e  &&  e.type   == =  c.HSApp.Snapping.SnappingResultType.CeilingPanel  &&  (i = !0), [c.HSApp.Snapping.SnappingResultType.LightingLines, c.HSApp.Snapping.SnappingResultType.Ceiling].includes(e.type))
                    if (n.length > 0) {

                        var t, o = u(n);
                        try {

                            for (o.s(); !(t = o.n()).done;) {

                                t.value.type  ! ==   c.HSApp.Snapping.SnappingResultType.Ceiling  &&  n.push(e)
                            }
                    } catch (e) {

                    o.e(e)
                } finally {

                o.f()
            }
    } else n.push(e)
})), t.forEach((function(e) {

if (e) {

    if (e.type   == =  c.HSApp.Snapping.SnappingResultType.CeilingPanel) {

        if (e.contentCenter  &&  "center"   == =  e.contentCenter.centerInfo) {

            var t = [],
            o = e.contentCenter.snapPoint;
            t.push({

                points: [{

                        x: o.x + 10,
                        y: o.y,
                        z: o.z
                    }, {

                    x: o.x,
                    y: o.y,
                    z: o.z
                }]
    }), t.push({

    points: [{

            x: o.x,
            y: o.y + 10,
            z: o.z
        }, {

        x: o.x,
        y: o.y,
        z: o.z
    }]
}), this.prepareAuxiliaryLines(t)
}
} else if (e.type   == =  c.HSApp.Snapping.SnappingResultType.LightingLines  &&  e.snapInfo  &&  !i)
if (e.snapInfo.customizedCeilingCenter) {

    var a = [],
    r = e.snapInfo.snapPoint;
    "center"   == =  e.snapInfo.customizedCeilingCenter ? (a.push({

        points: [{

                x: r[0].x + 10,
                y: r[0].y,
                z: r[0].z
            }, {

            x: r[0].x,
            y: r[0].y,
            z: r[0].z
        }]
}), a.push({

points: [{

        x: r[1].x,
        y: r[1].y + 10,
        z: r[1].z
    }, {

    x: r[1].x,
    y: r[1].y,
    z: r[1].z
}]
})) : a.push({

points: [{

        x: r[0].x,
        y: r[0].y,
        z: r[0].z
    }, {

    x: r[1].x,
    y: r[1].y,
    z: r[0].z
}]
}), this.prepareAuxiliaryLines(a)
} else this.prepareAuxiliaryLines(e.snapInfo.snapLines);
else if (2  ! ==   n.length  &&  e.type   == =  c.HSApp.Snapping.SnappingResultType.Ceiling  &&  e.contentCenter.isCenter) {

    var s = [],
    l = e.contentCenter.isCenter,
    u = e.contentCenter.snapPoints;
    "center"   == =  l ? (s.push({

        points: [{

                x: u[0].x + 10,
                y: u[0].y,
                z: u[0].z
            }, {

            x: u[0].x,
            y: u[0].y,
            z: u[0].z
        }]
}), s.push({

points: [{

        x: u[1].x,
        y: u[1].y + 10,
        z: u[1].z
    }, {

    x: u[1].x,
    y: u[1].y,
    z: u[1].z
}]
})) : s.push({

points: [{

        x: u[0].x,
        y: u[0].y,
        z: u[1].z
    }, {

    x: u[1].x,
    y: u[1].y,
    z: u[1].z
}]
}), this.prepareAuxiliaryLines(s)
}
if (this.cmd.content instanceof HSCore.Model.Beam  ||  this.cmd.current  &&  this.cmd.current.content instanceof HSCore.Model.Beam)
if (e.type   == =  c.HSApp.Snapping.SnappingResultType.WallMidLine) {

    var d = [],
    p = e.host;
    d.push({

        points: [{

                x: p.from.x,
                y: p.from.y
            }, {

            x: p.to.x,
            y: p.to.y
        }]
}), this.prepareAuxiliaryLines(d)
} else if (e.type   == =  c.HSApp.Snapping.SnappingResultType.WallInnerOuterLine) {

var h = [{

        points: e.snapLine
    }];
this.prepareAuxiliaryLines(h)
}
if (e.type   == =  c.HSApp.Snapping.SnappingResultType.FurnitureEgdePoint) {

    var f = [{

            points: e.snapPoints
        }];
this.showFurnitureAuxiliaryLines(f)
}
}
}), this)
}
}
}])
}(c.HSApp.View.SVG.Snap2d)
}
