/**
 * Module: module_404865
 * Original ID: 404865
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));
n(64605);
var c = a(n(486203)),
d = a(n(291556)),
u = a(n(390851));

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var f = "M0.0, 0.0",
h = 300,
m = 248,
y = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e]))._toVector3 = function(e) {

            return e.map((function(e) {

                return new THREE.Vector3(e.x  ||  e.X, e.y  ||  e.Y, e.z  ||  e.Z  ||  0)
            }))
    },
n._getOffset = function() {

    var e = Math.abs(n.state.offset) < 200 ? Math.abs(n.state.offset) + 5 : 205;
    return n.state.containLightSlot  ||  (e = Math.abs(n.state.offset) < 260 ? Math.abs(n.state.offset) + 5 : 265),
    e
},
n._findShortLength = function(e) {

    for (var t = 1 / 0, n = 0; n + 1 < e.length; n++) {

        var a = Math.sqrt((e[n].x - e[n + 1].x) * (e[n].x - e[n + 1].x) + (e[n].y - e[n + 1].y) * (e[n].y - e[n + 1].y));
        a < t  &&  (t = a)
    }
return t
},
n._renderFrontFace = function() {

    var e = n.state.outer,
    t = n.state.offset,
    a = n.state.radius,
    o = "",
    i = "",
    r = GeLib.PolygonUtils.getPolygonBoundingBox(e),
    l = 1.25 * r.XSize,
    s = 1.25 * r.YSize,
    c = h / l,
    d = m / s,
    u = c < d ? c : d;
    if (e  &&  e.length) {

        o = "M";
        var p = e.map((function(e) {

            return {

                x: e.x,
                y: e.y
            }
    }));
p.forEach((function(e) {

    o  +=  e.x + " " + e.y + " L"
})),
o = o.slice(0, o.length - 1) + "Z";
var g = HSCore.Util.Collision.OffsetPolygon([p], t, {

    miterLimit: .02,
    arcTolerance: .01
});
if (g  &&  g.length) {

    var f = n._toVector3(g[0]);
    GeLib.VectorUtils.isPointEqual(f[0], f[f.length - 1])  ||  f.push(f[0]);
    var y = n._findShortLength(f);
    a > y / 2  &&  (a = y / 2);
    var _ = GeLib.PolygonUtils.getFilletPathFromPath3d(f, void 0, a);
    i = "M",
    _.points.forEach((function(e) {

        i  +=  e.x + " " + e.y + " L"
    })),
i = i.slice(0, i.length - 1) + "Z"
} else n.state.containLightSlot = !1
}
var v = {

    "stroke-width": 1 / u + "px"
},
C = r.XSize * u,
b = r.YSize * u,
S = (h - C) / 2 / u,
w = (m - b) / 2 / u,
I = r.square.minX - S + " " + (r.square.minY - w) + " " + l + " " + s;
return React.createElement("div", {

    className: "ceilingFrontFacePolygon"
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: h,
height: m,
viewBox: I,
preserveAspectRatio: "xMinYMin meet",
style: {

    margin: "0 auto",
    display: "block"
}
}, React.createElement("g", {

fill: "none",
stroke: "#e2a749"
}, React.createElement("path", {

style: v,
d: o
})), React.createElement("g", {

fill: "none",
stroke: "#e2a749"
}, React.createElement("path", {

style: v,
d: i
}))))
},
n._createSidePathWithLightSlot = function(e, t, a) {

    var o = e.extrudeWidth1,
    i = e.extruedeWidth2,
    r = t.lightBandWidth,
    l = t.lightBandHeight,
    s = n._getOffset();
    return [new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, o + i, 0),
        new THREE.Vector3(s + r, o + i, 0),
        new THREE.Vector3(s + r, o + i - l, 0),
        new THREE.Vector3(s + r - 8, o + i - l, 0),
        new THREE.Vector3(s + r - 8, o + i - l / 2, 0),
        new THREE.Vector3(s, o + i - l / 2, 0),
        new THREE.Vector3(s, o, 0),
        new THREE.Vector3(a, o, 0),
        new THREE.Vector3(a, 0, 0),
        new THREE.Vector3(0, 0, 0)]
},
n._createLightCircle = function(e, t) {

    var a = e.extrudeWidth1,
    o = e.extruedeWidth2,
    i = t.lightBandWidth,
    r = t.lightBandHeight;
    return {

        cx: n._getOffset() + (i - r / 4) / 2,
        cy: a + o - (r / 2 + r / 4),
        r: r / 4
    }
},
n._createSidePathWithOutLightSlot = function(e, t) {

    var a = e.extrudeWidth1,
    o = e.extruedeWidth2,
    i = n._getOffset();
    return [new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, a + o, 0),
        new THREE.Vector3(i, a + o, 0),
        new THREE.Vector3(i, a, 0),
        new THREE.Vector3(t, a, 0),
        new THREE.Vector3(t, 0, 0),
        new THREE.Vector3(0, 0, 0)]
},
n._createShadowPath = function(e, t) {

    var n = e.svgWidth,
    a = e.svgHeight;
    return [new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, a, 0),
        new THREE.Vector3(n - t, a, 0),
        new THREE.Vector3(n - t, n - t, 0),
        new THREE.Vector3(n, n - t, 0),
        new THREE.Vector3(n, 0, 0),
        new THREE.Vector2(0, 0, 0)]
},
n._createMoldingRectOnCeiling = function(e, t) {

    return {

        x: 0,
        y: e.extrudeWidth1 + e.extruedeWidth2,
        width: t,
        height: t
    }
},
n._createMoldingRectOnLightSlot = function(e, t) {

    var a = e.extrudeWidth1,
    o = e.extruedeWidth2,
    i = t.lightBandWidth,
    r = t.lightBandHeight;
    return {

        x: n._getOffset() + i,
        y: a + o - r,
        width: r,
        height: r
    }
},
n._createLengthMarkPath = function(e, t) {

    var a = e.extrudeWidth1,
    o = e.extruedeWidth2,
    i = n._getOffset(),
    r = "M" + (i / 2 - t) + " " + (a - t) + " L" + (i / 2 - t) + " " + (a + (o - 10) / 2 - t),
    l = "M" + (i / 2 - t) + " " + (a + (o - 10) / 2 + 10 - t) + " L" + (i / 2 - t) + " " + (a + o - t);
    return {

        lenMark3part1: "M" + (i / 2 - t) + " " + (0 - t) + " L" + (i / 2 - t) + " " + (a / 3 - t),
        lenMark3part2: "M" + (i / 2 - t) + " " + (2 * a / 3 - t) + " L" + (i / 2 - t) + " " + (a - t),
        text3: {

            x: i / 2 - t,
            y: 2 * a / 3 - t,
            value: 10 * n.state.sideHeight1
        },
    lenMark3Circle1: {

        cx: i / 2 - t,
        cy: 0 - t,
        r: 1.5
    },
lenMark3Circle2: {

    cx: i / 2 - t,
    cy: a - t,
    r: 1.5
},
lenMark4part1: r,
lenMark4part2: l,
text4: {

    x: i / 2 - t,
    y: a + (o - 10) / 2 + 10 - t,
    value: 10 * n.state.sideHeight2
},
lenMark4Circle2: {

    cx: i / 2 - t,
    cy: a + o - t,
    r: 1.5
}
}
},
n._createStillMarkLine = function(e, t) {

    var n = e.extrudeWidth1,
    a = (e.extruedeWidth2, (h - t) / 2),
    o = [new THREE.Vector3(0 + t, n / 3, 0),
        new THREE.Vector3(a, n / 3, 0),
        new THREE.Vector3(a, n / 3 - 6, 0),
        new THREE.Vector3(a + 10, n / 3 + 6, 0),
        new THREE.Vector3(a + 10, n / 3, 0),
        new THREE.Vector3(h - t, n / 3, 0)],
    i = [new THREE.Vector3(0 + t, 2 * n / 3, 0),
        new THREE.Vector3(a, 2 * n / 3, 0),
        new THREE.Vector3(a, 2 * n / 3 - 6, 0),
        new THREE.Vector3(a + 10, 2 * n / 3 + 6, 0),
        new THREE.Vector3(a + 10, 2 * n / 3, 0),
        new THREE.Vector3(h - t, 2 * n / 3, 0)],
    r = "M",
    l = "M";
    return o.forEach((function(e) {

        r  +=  e.x - t + " " + (e.y - t) + " L"
    })),
r = r.slice(0, r.length - 1) + "Z",
i.forEach((function(e) {

    l  +=  e.x - t + " " + (e.y - t) + " L"
})),
l = l.slice(0, l.length - 1) + "Z",
{

    stillMarkPathStr1: r,
    stillMarkPathStr2: l
}
},
n._createOffsetMarkline = function(e, t, a) {

    var o = 10 * (Math.abs(n.state.offset) + (n.state.containLightSlot ? 15 : 0)),
    i = e.extrudeWidth1,
    r = e.extruedeWidth2,
    l = t.lightBandWidth,
    s = t.lightBandHeight,
    c = n._getOffset(),
    d = i + r - s / 4;
    if (n.state.containLightSlot) {

        var u = (c + l) / 2,
        p = u - (o > 1e3 ? 14 : 10);
        return {

            offsetMarkpart1: "M" + (0 - a) + " " + (d - a) + " L" + (p - a) + " " + (d - a) + " Z",
            offsetMarkpart2: "M" + (u + (o > 1e3 ? 14 : 10) - a) + " " + (d - a) + " L" + (c + l - a) + " " + (d - a) + "Z",
            text: {

                x: p - a + (o > 1e3 ? 5 : 2),
                y: d - a + 2.5,
                value: o
            },
        offsetMarkCircle1: {

            cx: 0 - a,
            cy: d - a,
            r: 1.5
        },
    offsetMarkCircle2: {

        cx: c + l - a,
        cy: d - a,
        r: 1.5
    }
}
}
},
n._createSideFaceProfile = function(e, t, a, o, i, r) {

    var l = i ? React.createElement("g", {

        fill: "none"
    }, React.createElement("path", {

    style: r.markStrokeStyle,
    d: i.offsetMarkpart1
}), React.createElement("path", {

style: r.markStrokeStyle,
d: i.offsetMarkpart2
}), React.createElement("text", {

x: i.text.x,
y: i.text.y,
style: {

    "text-anchor": "start",
    "font-size": "9px",
    stroke: "#808080",
    fill: "none",
    "stroke-width": "0.5px"
}
}, i.text.value), React.createElement("circle", {

cx: i.offsetMarkCircle1.cx,
cy: i.offsetMarkCircle1.cy,
r: i.offsetMarkCircle1.r,
style: r.markStrokeStyle
}), React.createElement("circle", {

cx: i.offsetMarkCircle2.cx,
cy: i.offsetMarkCircle2.cy,
r: i.offsetMarkCircle2.r,
style: r.markStrokeStyle
})) : void 0,
s = React.createElement("g", null, React.createElement("g", {

    fill: "none"
}, React.createElement("path", {

style: r.stillMarkStrokeStyle,
d: o.stillMarkPathStr1
}), React.createElement("path", {

style: r.stillMarkStrokeStyle,
d: o.stillMarkPathStr2
})), React.createElement("g", {

fill: "none"
}, React.createElement("path", {

style: r.markStrokeStyle,
d: a.lenMark3part1
}), React.createElement("path", {

style: r.markStrokeStyle,
d: a.lenMark3part2
}), React.createElement("text", {

x: a.text3.x,
y: a.text3.y - 2,
style: r.markTextStyle
}, a.text3.value), React.createElement("circle", {

cx: a.lenMark3Circle1.cx,
cy: a.lenMark3Circle1.cy,
r: a.lenMark3Circle1.r,
style: r.markStrokeStyle
}), React.createElement("circle", {

cx: a.lenMark3Circle2.cx,
cy: a.lenMark3Circle2.cy,
r: a.lenMark3Circle2.r,
style: r.markStrokeStyle
})), React.createElement("g", {

fill: "none"
}, React.createElement("path", {

style: r.markStrokeStyle,
d: a.lenMark4part1
}), React.createElement("path", {

style: r.markStrokeStyle,
d: a.lenMark4part2
}), React.createElement("text", {

x: a.text4.x,
y: a.text4.y - 2,
style: r.markTextStyle
}, a.text4.value), React.createElement("circle", {

cx: a.lenMark4Circle2.cx,
cy: a.lenMark4Circle2.cy,
r: a.lenMark4Circle2.r,
style: r.markStrokeStyle
})), l);
return n.state.containLightSlot ? React.createElement("g", {

    fill: "none",
    stroke: "#e2a749"
}, React.createElement("path", {

style: r.strokeStyle,
d: e
}), React.createElement("circle", {

cx: t.cx,
cy: t.cy,
r: t.r,
fill: "#e2a749"
}), s) : React.createElement("g", {

fill: "none",
stroke: "#e2a749"
}, React.createElement("path", {

style: r.strokeStyle,
d: e
}), s)
},
n._creatCeilMoldingProfile = function(e, t, a) {

    return n.state.containCeilModling  &&  n.state.ceilMoldingPath ? React.createElement("g", {

        style: {

            "stroke-width": "-1px",
            stroke: "#e2a749",
            fill: "none"
        },
    transform: "translate(" + e.x + ", " + e.y + ") scale(" + e.width + ", " + (n.state.ceilMoldingFlip ? -e.width : e.width) + ") "
}, React.createElement("path", {

d: n.state.ceilMoldingPath
})) : React.createElement("g", {

stroke: "#808080",
transform: "translate(" + e.x + ", " + (e.y + 2) + ")"
}, React.createElement("rect", {

width: e.width,
height: e.height,
style: t,
fill: "none"
}), React.createElement("text", {

x: e.width / 2,
y: e.height / 2,
style: a
}, "5"))
},
n._createLightMoldingProfile = function(e, t, a, o) {

    var i = {

        "stroke-width": "-1px",
        stroke: "#e2a749",
        fill: "none"
    },
r = n.state.lightMoldingPath.slice(0);
return r  +=  " L0, 0Z",
n.state.containLightSlot ? n.state.containLightSlotMolding  &&  r ? React.createElement("g", {

    style: i,
    transform: "translate(" + e.x + ", " + (e.y + e.width) + ") scale(" + e.width + ", " + (n.state.lightMoldingFlip ? e.width : -e.width) + ") "
}, React.createElement("path", {

d: r
})) : React.createElement("g", {

stroke: "#808080",
transform: "translate(" + (e.x + 2) + ", " + e.y + ")"
}, React.createElement("rect", {

width: e.width,
height: e.height,
style: a,
fill: "none"
}), React.createElement("text", {

x: e.width / 2,
y: e.height / 2,
style: o
}, "6")) : n.state.containLightSlotMolding  &&  r ? React.createElement("g", {

style: i,
transform: "translate(" + t.x + ", " + (t.y + t.width) + ") scale(" + t.width + ", " + (n.state.lightMoldingFlip ? t.width : -t.width) + ") "
}, React.createElement("path", {

d: r
})) : React.createElement("g", {

stroke: "#808080",
transform: "translate(" + (t.x + 2) + ", " + t.y + ")"
}, React.createElement("rect", {

width: t.width,
height: t.height,
style: a,
fill: "none"
}), React.createElement("text", {

x: t.width / 2,
y: t.height / 2,
style: o
}, "6"))
},
n._createShadowPathProfile = function(e, t) {

    return React.createElement("g", {

        fill: "url(#backgroundImage)"
    }, React.createElement("path", {

    style: t,
    d: e
}))
},
n._sideFaceStyle = function() {

    return {

        svgStyle: {

            margin: "0 auto",
            display: "block"
        },
    strokeStyle: {

        "stroke-width": "1px"
    },
dashLineStyle: {

    "stroke-dasharray": "0.5 1"
},
ceilNumberStyle: {

    "font-size": "12px",
    "stroke-width": "0.1",
    "font-family": "Verdana",
    fill: "#808080",
    "alignment-baseline": "middle",
    "text-anchor": "middle"
},
lightNumberStyle: {

    "font-size": "12px",
    "stroke-width": "0.1",
    "font-family": "Verdana",
    fill: "#808080",
    "alignment-baseline": "middle",
    "text-anchor": "middle"
},
markStrokeStyle: {

    "stroke-width": "1px",
    stroke: "#808080"
},
markTextStyle: {

    "text-anchor": "middle",
    "font-size": "9px",
    stroke: "#808080",
    fill: "none",
    "stroke-width": "0.5px"
},
stillMarkStrokeStyle: {

    "stroke-width": "0.35px",
    stroke: "#808080"
}
}
},
n._renderSideFace = function() {

    var e = 30,
    t = 2.5 * n.state.sideHeight2,
    a = 290,
    o = h,
    i = -10,
    r = n._createSidePathWithLightSlot({

        extrudeWidth1: e,
        extruedeWidth2: t
    }, {

    lightBandWidth: 60,
    lightBandHeight: 20
}, a),
l = n._createLightCircle({

    extrudeWidth1: e,
    extruedeWidth2: t
}, {

lightBandWidth: 60,
lightBandHeight: 20
});
n.state.containLightSlot  ||  (r = n._createSidePathWithOutLightSlot({

    extrudeWidth1: e,
    extruedeWidth2: t
}, a));
var s = "M";
r.forEach((function(e) {

    s  +=  e.x - i + " " + (e.y - i) + " L"
})),
s = s.slice(0, s.length - 1) + "Z",
l.cx = l.cx - i,
l.cy = l.cy - i;
var c = n._createShadowPath({

    svgWidth: o,
    svgHeight: 248
}, a),
d = "M";
c.forEach((function(e) {

    d  +=  e.x + " " + e.y + " L"
})),
d = d.slice(0, d.length - 1) + "Z";
var p = n._createLengthMarkPath({

    extrudeWidth1: e,
    extruedeWidth2: t
}, i),
g = n._createStillMarkLine({

    extrudeWidth1: e,
    extruedeWidth2: t
}, i),
f = n._createOffsetMarkline({

    extrudeWidth1: e,
    extruedeWidth2: t
}, {

lightBandWidth: 60,
lightBandHeight: 20
}, i),
m = n._createMoldingRectOnCeiling({

    extrudeWidth1: e,
    extruedeWidth2: t
}, 20);
m.x = m.x - i,
m.y = m.y - i;
var y = n._createMoldingRectOnLightSlot({

    extrudeWidth1: e,
    extruedeWidth2: t
}, {

lightBandWidth: 60,
lightBandHeight: 20
});
y.x = y.x - i,
y.y = y.y - i;
var _ = {
};
_.x = y.x - 60,
_.y = y.y,
_.width = y.width,
_.height = y.height;
var v = n._sideFaceStyle(),
C = v.svgStyle,
b = v.strokeStyle,
S = v.dashLineStyle,
w = v.ceilNumberStyle,
I = v.lightNumberStyle,
M = v.markStrokeStyle,
A = v.markTextStyle,
T = v.stillMarkStrokeStyle,
x = n._createSideFaceProfile(s, l, p, g, f, {

    strokeStyle: b,
    markStrokeStyle: M,
    markTextStyle: A,
    stillMarkStrokeStyle: T
}),
E = n._creatCeilMoldingProfile(m, S, w),
k = n._createLightMoldingProfile(y, _, S, I),
P = n._createShadowPathProfile(d, b);
return React.createElement("div", {

    className: "ceilingSideFacePolygon"
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: o,
height: 248,
viewBox: "0 0 300 248",
preserveAspectRatio: "xMinYMin meet",
style: C
}, React.createElement("defs", null, React.createElement("pattern", {

id: "backgroundImage",
patternUnits: "userSpaceOnUse",
width: "100%",
height: "100%"
}, React.createElement("image", {

width: "300",
height: "300",
xlinkHref: u.default
}))), P, x, E, k))
},
n.state = {

    title: ResourceManager.getString("plugin_customizedModeling_ceiling_frontface_title"),
    outer: e.data.outer,
    offset: e.data.offset,
    radius: e.data.radius,
    faceType: "frontFace",
    sideHeight1: e.data.sideHeight1,
    sideHeight2: e.data.sideHeight2,
    containLightSlot: !0,
    containCeilModling: !1,
    containLightSlotMolding: !1,
    ceilMoldingPath: f,
    ceilMoldingFlip: !0,
    lightMoldingPath: f,
    lightMoldingFlip: !0
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_chageBottomBtnStyle",
        value: function(e, t, n, a) {

            var o = document.getElementsByClassName("ceilingFrontFace")[0],
            i = document.getElementsByClassName("ceilingSideFace")[0];
            o  &&  (o.style.backgroundColor = e, o.style.color = t), i  &&  (i.style.backgroundColor = n, i.style.color = a)
        }
}, {

key: "_changePropertyBar",
value: function(e, t) {

    var n = this.props.data.showAutoCeilingProperty;
    n  &&  n(e, t)
}
}, {

key: "frontFaceModeClick",
value: function() {

    this._chageBottomBtnStyle("#1B79BB", "#fafafa", "#dbdbdb", "#343a40"), this._changePropertyBar("frontFace", {

        offset: this.state.offset,
        radius: this.state.radius
    });
var e = ResourceManager.getString("plugin_customizedModeling_ceiling_frontface_title");
this.setState({

    title: e
}), this.setState({

faceType: "frontFace"
})
}
}, {

key: "sideFaceModeClick",
value: function() {

    this._chageBottomBtnStyle("#dbdbdb", "#343a40", "#1B79BB", "#fafafa"), this._changePropertyBar("sideFace", {

        height1: this.state.sideHeight1,
        height2: this.state.sideHeight2
    });
var e = ResourceManager.getString("plugin_customizedModeling_ceiling_sideface_title");
this.setState({

    title: e
}), this.setState({

faceType: "sideFace"
})
}
}, {

key: "_headerRender",
value: function() {

    return "frontFace"   == =  this.state.faceType ? React.createElement("img", {

        src: c.default
    }) : React.createElement("img", {

    src: d.default
})
}
}, {

key: "render",
value: function() {

    var e = this,
    t = "frontFace"   == =  this.state.faceType ? this._renderFrontFace() : this._renderSideFace();
    return React.createElement("div", {

        className: "ceilingPanelFrame"
    }, React.createElement("div", {

    className: "ceilingPanelHeader"
}, React.createElement("span", {

className: "ceilingSketchMap"
}, this._headerRender()), React.createElement("span", {

className: "ceilingPanelTitle"
}, this.state.title)), React.createElement("div", {

className: "ceilingPanelContent"
}, t), React.createElement("div", {

className: "ceilingPanelTail"
}, React.createElement("span", {

className: "ceilingFrontFace",
onClick: function() {

    return e.frontFaceModeClick()
}
}, ResourceManager.getString("plugin_customizedModeling_ceiling_frontface")), React.createElement("span", {

className: "ceilingSideFace",
onClick: function() {

    return e.sideFaceModeClick()
}
}, ResourceManager.getString("plugin_customizedModeling_ceiling_sideface"))))
}
}])
}(React.Component);
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "create",
        value: function(t, n, a, o, i, r) {

            var l = document.getElementById("ui-container");
            if (l  &&  !document.getElementById("autoceiling-preview-panel")) {

                var s = document.createElement("div");
                s.setAttribute("id", "autoceiling-preview-panel"), s.className = "autoceiling-preview-panel", l.appendChild(s);
                var c = {

                    showAutoCeilingProperty: t,
                    outer: n,
                    offset: a,
                    radius: o,
                    sideHeight1: i,
                    sideHeight2: r
                };
            e.instance = ReactDOM.render(React.createElement(y, {

                data: c
            }), s)
    }
}
}, {

key: "updateOffsetRadius",
value: function(t, n) {

    e.instance  &&  (e.instance.setState({

        offset: t
    }), e.instance.setState({

    radius: n
}))
}
}, {

key: "updateSideHeight",
value: function(t, n) {

    e.instance  &&  (e.instance.setState({

        sideHeight1: t
    }), e.instance.setState({

    sideHeight2: n
}))
}
}, {

key: "createLightSlot",
value: function(t) {

    e.instance  &&  e.instance.setState({

        containLightSlot: t
    })
}
}, {

key: "createMoldingOnCeiling",
value: function(t) {

    e.instance  &&  e.instance.setState({

        containCeilModling: t
    })
}
}, {

key: "createMoldingOnLightSlot",
value: function(t) {

    e.instance  &&  e.instance.setState({

        containLightSlotMolding: t
    })
}
}, {

key: "updateMoldingOnCeiling",
value: function(t) {

    e.instance  &&  e.instance.setState({

        ceilMoldingPath: t.profile,
        ceilMoldingFlip: t.flip
    })
}
}, {

key: "updateMoldingOnLightSlot",
value: function(t) {

    e.instance  &&  e.instance.setState({

        lightMoldingPath: t.profile,
        lightMoldingFlip: t.flip
    })
}
}, {

key: "destroy",
value: function() {

    var t = document.getElementById("autoceiling-preview-panel");
    t  &&  (ReactDOM.unmountComponentAtNode(t), t.parentNode.removeChild(t), e.instance = void 0)
}
}])
}()
}
