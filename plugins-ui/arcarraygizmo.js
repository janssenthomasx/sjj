/**
 * Module: ArcArrayGizmo
 * Original ID: 948793
 * Exports: ArcArrayGizmo
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ArcArrayGizmo = void 0;
var o = i(n(797560)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(518193),
h = i(n(866687)),
f = n(815362),
g = n(117525);

function m(e, t) {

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

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var b = function(e) {

    return e.SelectCircleCenter = "0",
    e.SelectStartPoint = "1",
    e.SelectEndPoint = "2",
    e.FinishCmd = "3",
    e
}(b  ||  {
});
t.ArcArrayGizmo = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        (o = v(this, t, [e, n, i])).arrayBound = void 0,
        o.circularRing = new h.default.Element,
        o.centerPoint = new h.default.Circle,
        o.startPoint = new h.default.Circle,
        o.endPoint = new h.default.Circle,
        o.startLine = new h.default.Line,
        o.endLine = new h.default.Line,
        o.arcRing = new h.default.Circle,
        o.highlightBoundMap = new Map,
        o.status = b.SelectCircleCenter,
        o.hasSnappedToCenter = !1,
        o.canvasCenterPos = new f.Vector2,
        o.canvasStartPos = new f.Vector2,
        o.element = void 0,
        o.lastAngle = 0,
        o.angle = 0,
        o.startAngle = 0,
        o.arrayNum = void 0,
        o.currentCanvasPt = new f.Vector2,
        o.currentScreenPt = new f.Vector2,
        o.isClockWise = void 0,
        o.content = void 0,
        o.cmdMgr = void 0,
        o.onMouseClick = function(e) {

            var t = o.currentCanvasPt,
            n = p.HSApp.App.getApp().cmdManager;
            if (2   == =  (null  ==  e ? void 0 : e.button)) return n.cancel();
            switch (o.status) {

                case b.SelectCircleCenter:
                o.canvasCenterPos = t,
                o.status = b.SelectStartPoint,
                o.resetCenterPointStyle(),
                o.addStartPoint(),
                o.addStartLine(),
                g.ArcArrayParamsCardControl.update({

                    isShow: !1,
                    tip: ResourceManager.getString("liveHint_arc_array_start")
                });
            break;
            case b.SelectStartPoint:
            o.canvasStartPos = t,
            o.status = b.SelectEndPoint,
            o.startLine.attr({

                "stroke-dasharray": "0"
            }),
        o.addEndPoint(),
        o.addEndLine(),
        o.addArcRing(),
        o.addArrayBound(o.arrayNum - 1);
        break;
        case b.SelectEndPoint:
        o.endLine.attr({

            "stroke-dasharray": "0"
        }),
    o.arrayBound.forEach((function(e) {

        return e.remove()
    })),
o.status = b.FinishCmd,
updateMouseTips();
var i = o.getParams();
n.receive("enter", i),
g.ArcArrayParamsCardControl.update({

    isShow: !1,
    tip: ResourceManager.getString("liveHint_arc_array_complete")
});
break;
case b.FinishCmd:
n.receive("complete", {
}),
g.ArcArrayParamsCardControl.destroy()
}
},
o.updateParam = function(e) {

    var t = e.arrayNum,
    n = e.angle;
    if (void 0  ! ==   t  &&  t  ! ==   o.arrayNum) {

        var i = t - o.arrayNum;
        i > 0 ? o.addArrayBound(i) : o.removeArrayBound(-i),
        o.arrayNum = t,
        o.updateStatusBar(o.currentScreenPt),
        o.updateArrayBound(o.angle)
    }
void 0  ! ==   n  &&  n  ! ==   o.angle  &&  (o.angle = o.isClockWise ? n : 360 - n, o.onMouseMove(void 0, o.currentScreenPt.x, o.currentScreenPt.y, o.angle))
},
o.element = [],
o.arrayBound = [],
o.content = i.content,
o.arrayNum = i.arrayNum;
var r = p.HSApp.App.getApp();
return o.cmdMgr = r.cmdManager,
o.cmdMgr.signalCommandTerminated.listen(o.cancelCmd, o),
o.signalHook.listen(o.canvas.signalViewBoxChanged, (function() {

    return o.dirtyGraph()
})),
o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCleanup",
        value: function() {

            var e, n, i, o, a;
            updateMouseTips(), this.cmdMgr.signalCommandTerminated.listen(this.cancelCmd, this), (e = t, n = "onCleanup", i = this, o = 3, a = (0, c.default)((0, l.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

                return a.apply(i, e)
            } : a)([])
    }
}, {

key: "onDraw",
value: function() {

    if (0   == =  this.element.length) this.drawing  &&  this.drawing.attr({

        cursor: "url(".concat(d.HSConstants.Resources.svgs.arcArrayCursor, ") 1 0, crosshair")
    }), this.addCircularRing(), this.addCenterPoint(), g.ArcArrayParamsCardControl.create({

    isShow: !1,
    tip: ResourceManager.getString("liveHint_arc_array_center")
});
else {

    var e = this.context.getScaleFactor();
    [this.startPoint, this.endPoint].forEach((function(t) {

        return t.radius(4 / e)
    }));
var t = this.hasSnappedToCenter ? 6 : 4;
this.centerPoint.radius(t / e), this.arcRing.width()  &&  this.arcRing.scale(110 / (this.arcRing.width() * e));
var n = this.circularRing.width(),
i = 122 / e,
o = (n - i) / 2;
this.circularRing.width(i).height(i).x(this.circularRing.x() + o).y(this.circularRing.y() + o)
}
}
}, {

key: "dirtyGraph",
value: function() {

    this.dirty = !0
}
}, {

key: "cancelCmd",
value: function(e) {

    e.data.cmd.type   == =  HSFPConstants.CommandType.CmdContentArcArray  &&  g.ArcArrayParamsCardControl.destroy()
}
}, {

key: "updateStatusBar",
value: function(e) {

    var t = this;
    g.ArcArrayParamsCardControl.update({

        angle: Math.floor(this.isClockWise ? this.angle : 360 - this.angle),
        num: this.arrayNum,
        tip: ResourceManager.getString("liveHint_arc_array_end"),
        updateParam: function(e) {

            return t.updateParam(e)
        },
    onPreview: function() {

        return t.onMouseClick()
    }
}), updateMouseTips("".concat(Math.floor(this.isClockWise ? this.angle : 360 - this.angle), "°, ").concat(this.arrayNum, " ").concat(ResourceManager.getString("unitType_ge")), e)
}
}, {

key: "onMouseMove",
value: function(e, t, n, i) {

    var o = new f.Vector2({

        x: t,
        y: n
    }),
a = new f.Vector2(this.canvas.screenPointToCanvas(o));
switch (this.status) {

    case b.SelectCircleCenter:
    a = this.snapToContentCenter(o), this.updateSvgElement([this.circularRing, this.centerPoint], a);
    break;
    case b.SelectStartPoint:
    var r = 180 * new f.Vector2(1, 0).angleTo(a.subtracted(this.canvasCenterPos)) / Math.PI;
    this.startAngle = r, this.updateSvgElement([this.startPoint, this.startLine], a), h.default.select("#circle").get(0).attr({

        transform: "rotate(".concat(r, ", ", 61, ", ", 61, ")")
    });
break;
case b.SelectEndPoint:
var s = this.snapToAngle(a, i);
a = s.snapPos;
var l = s.snapAngle;
this.updateSvgElement([this.endPoint, this.endLine], a), this.updateArc(l), this.updateArrayBound(l), this.updateStatusBar(o)
}
this.currentCanvasPt = a, this.currentScreenPt = o
}
}, {

key: "addCircularRing",
value: function() {

    var e, t = this.context,
    n = this.context.getScaleFactor(),
    i = null   == =  (e = t.svgEx('<svg x="0" y="0" width="122" height="122" viewBox="0 0 122 122" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"">\n <g id="圆弧阵列" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\n <g id="circle">\n <path d="M61, 0 C27.3106303, 0 0, 27.3106303 0, 61 C0, 94.6893697 27.3106303, 122 61, 122 C94.6893697, 122 122, 94.6893697 122, 61 C122, 27.3106303 94.6893697, 0 61, 0 Z M61, 1 C94.137085, 1 121, 27.862915 121, 61 C121, 94.137085 94.137085, 121 61, 121 C27.862915, 121 1, 94.137085 1, 61 C1, 27.862915 27.862915, 1 61, 1 Z" id="椭圆形" fill="#FFFFFF" fill-rule="nonzero" opacity="0.29691133"></path>\n <path d="M61, 11 C88.6142375, 11 111, 33.3857625 111, 61 C111, 88.6142375 88.6142375, 111 61, 111 C33.3857625, 111 11, 88.6142375 11, 61 C11, 33.3857625 33.3857625, 11 61, 11 Z M61, 12 C33.9380473, 12 12, 33.9380473 12, 61 C12, 88.0619527 33.9380473, 110 61, 110 C88.0619527, 110 110, 88.0619527 110, 61 C110, 33.9380473 88.0619527, 12 61, 12 Z" id="椭圆形备份-2" fill="#FFFFFF" fill-rule="nonzero" opacity="0.29691133"></path>\n <path d="M61, 1 C94.137085, 1 121, 27.862915 121, 61 C121, 94.137085 94.137085, 121 61, 121 C27.862915, 121 1, 94.137085 1, 61 C1, 27.862915 27.862915, 1 61, 1 Z M61, 11 C33.3857625, 11 11, 33.3857625 11, 61 C11, 88.6142375 33.3857625, 111 61, 111 C88.6142375, 111 111, 88.6142375 111, 61 C111, 33.3857625 88.6142375, 11 61, 11 Z" id="形状结合" fill-opacity="0.699539718" fill="#000000" opacity="0.3"></path>\n <path d="M61.5, 110.995 L61.500584, 120.997955 C61.3338838, 120.999318 61.1670216, 121 61, 121 L60.5, 120.995 L60.4997143, 110.997549 C60.6662826, 110.999182 60.8330457, 111 61, 111 L61.5, 110.995 Z M96.5631509, 96.1463062 L103.634131, 103.217667 C103.399616, 103.454481 103.163142, 103.689351 102.924735, 103.922252 L95.8536326, 96.8500682 C96.092464, 96.6178342 96.3289827, 96.3832343 96.5631509, 96.1463062 Z M25.764955, 96.4752277 L18.6937435, 103.54622 C18.4577465, 103.311546 18.2236909, 103.074921 17.991603, 102.836373 L25.0626121, 95.7636081 C25.2943659, 96.0031374 25.5284929, 96.2403566 25.764955, 96.4752277 Z M110.996, 60.499 L120.997951, 60.4989205 C120.999316, 60.6657855 121, 60.8328129 121, 61 L120.995, 61.499 L110.997549, 61.5002857 C110.999182, 61.3337174 111, 61.1669543 111, 61 L110.996, 60.499 Z M11, 61 L11.004, 61.499 L1.00203654, 61.4995838 C1.00067972, 61.3332164 1, 61.1666876 1, 61 L1.004, 60.499 L11.002457, 60.4991093 C11.0008203, 60.6658788 11, 60.8328436 11, 61 Z M18.7823333, 18.3658686 L25.8536938, 25.4368491 C25.6167657, 25.6710173 25.3821658, 25.907536 25.1499318, 26.1463674 L18.0777482, 19.075265 C18.3106488, 18.836858 18.5455192, 18.6003838 18.7823333, 18.3658686 Z M103.54622, 18.6937435 L96.4752277, 25.764955 C96.2403566, 25.5284929 96.0031374, 25.2943659 95.7636081, 25.0626121 L102.836373, 17.991603 C103.074921, 18.2236909 103.311546, 18.4577465 103.54622, 18.6937435 Z M61, 1 L61.5, 1.004 L61.5008907, 11.002457 C61.3341212, 11.0008203 61.1671564, 11 61, 11 L60.5, 11.003 L60.4999197, 1.0020406 C60.6664523, 1.00068107 60.8331466, 1 61, 1 Z" id="形状结合" fill-opacity="0.699539718" fill="#000000" opacity="0.197157942"></path>\n </g>\n </g>\n</svg>'))  ||  void 0   == =  e  ||  null   == =  (e = e.width(122 / n))  ||  void 0   == =  e  ||  null   == =  (e = e.height(122 / n))  ||  void 0   == =  e ? void 0 : e.hide();
    i  &&  (this.layer.appendChild(i), this.circularRing = i, this.element.push(this.circularRing))
}
}, {

key: "createPoint",
value: function() {

    var e = this.context.getScaleFactor();
    return (new h.default.Circle).radius(4 / e).center(0, 0).attr({

        fill: "#19191E",
        stroke: "#ffffff",
        "stroke-width": "1px",
        "vector-effect": "non-scaling-stroke",
        "pointer-events": "none"
    }).hide()
}
}, {

key: "addCenterPoint",
value: function() {

    this.centerPoint = this.createPoint(), this.layer.appendChild(this.centerPoint), this.element.push(this.centerPoint)
}
}, {

key: "resetCenterPointStyle",
value: function() {

    var e = this.context.getScaleFactor();
    this.centerPoint.attr({

        fill: "#19191E",
        stroke: "#ffffff",
        opacity: 1
    }).radius(4 / e)
}
}, {

key: "addStartPoint",
value: function() {

    this.startPoint = this.createPoint(), this.layer.appendChild(this.startPoint), this.element.push(this.startPoint)
}
}, {

key: "addEndPoint",
value: function() {

    this.endPoint = this.createPoint(), this.layer.appendChild(this.endPoint), this.element.push(this.endPoint)
}
}, {

key: "createLine",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    };
return (new h.default.Line).attr(function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}({

"stroke-width": 1,
"pointer-events": "none",
"vector-effect": "non-scaling-stroke",
stroke: "#545454",
"stroke-dasharray": "4 5",
x1: "".concat(this.canvasCenterPos.x),
y1: "".concat(this.canvasCenterPos.y)
}, e)).hide()
}
}, {

key: "addStartLine",
value: function() {

    this.startLine = this.createLine(), this.layer.appendChild(this.startLine), this.element.push(this.startLine)
}
}, {

key: "addEndLine",
value: function() {

    this.endLine = this.createLine(), this.layer.appendChild(this.endLine), this.element.push(this.endLine)
}
}, {

key: "addArcRing",
value: function() {

    var e = this.context.getScaleFactor();
    this.arcRing = (new h.default.Circle).radius(55 / e).attr({

        stroke: "#396EFE",
        "stroke-width": "".concat(10 / e, "px"),
        "fill-opacity": 0,
        "stroke-dasharray": "0 360",
        transform: "rotate(".concat(this.startAngle, " ").concat(this.canvasCenterPos.x, " ").concat(this.canvasCenterPos.y, ")")
    }).center(this.canvasCenterPos.x, this.canvasCenterPos.y), this.layer.appendChild(this.arcRing), this.element.push(this.arcRing)
}
}, {

key: "createContentBoundPath",
value: function(e) {

    var t = this,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "#396EFE",
    i = "";
    return e.forEach((function(e) {

        var n = t.canvas.modelPointToCanvas(e);
        i  +=  "".concat(n.x, ", ").concat(n.y, " ")
    })), (new h.default.Polygon).attr({

    points: i
}).fill("none").stroke({

width: 1,
color: n
})
}
}, {

key: "addArrayBound",
value: function(e) {

    for (var t = this.content, n = 0; n < e; n++) {

        var i = t.bound  &&  this.createContentBoundPath(t.outline);
        this.arrayBound.push(i), this.layer.appendChild(i), this.element.push(i)
    }
}
}, {

key: "removeArrayBound",
value: function(e) {

    for (var t = 0; t < e; t++) {

        var n = this.arrayBound.pop();
        this.layer.removeChild(n)
    }
}
}, {

key: "updateSvgElement",
value: function(e, t) {

    e.forEach((function(e) {

        switch (!0) {

            case e instanceof h.default.Circle:
            e.center(t.x, t.y);
            break;
            case e instanceof h.default.Line:
            e.attr({

                x2: "".concat(t.x),
                y2: "".concat(t.y)
            });
        break;
        default:
        e.attr({

            x: t.x - .5 * e.width(),
            y: t.y - .5 * e.height()
        }).show()
}
e.show()
}))
}
}, {

key: "updateArc",
value: function(e) {

    this.angle = e;
    var t = this.checkClockWise(this.lastAngle, e);
    void 0  ! ==   t  &&  (this.isClockWise = t);
    var n = this.arcRing.width() * Math.PI,
    i = e / 360,
    o = "".concat(n * i, " ").concat((1 - i) * n),
    a = this.isClockWise ? "".concat(o) : "0 ".concat(o);
    this.arcRing.attr({

        "stroke-dasharray": a
    }), this.lastAngle = e
}
}, {

key: "convertedAngle",
value: function(e) {

    var t = e;
    return e > 180  &&  (t = e - 360), t
}
}, {

key: "checkClockWise",
value: function(e, t) {

    var n = this.convertedAngle(e),
    i = this.convertedAngle(t);
    if (Math.abs(n) < 90  &&  Math.abs(i) < 90) {

        if (n  <=  0  &&  i > 0) return !0;
        if (n  >=  0  &&  i < 0) return !1
    }
}
}, {

key: "updateArrayBound",
value: function(e) {

    for (var t = this.canvasCenterPos, n = 0; n < this.arrayNum - 1; n++) {

        var i = e * (n + 1);
        this.arrayBound[n].attr({

            transform: "rotate(".concat(i, ", ").concat(t.x, ", ").concat(t.y, ")")
        })
}
}
}, {

key: "snapToContentCenter",
value: function(e) {

    var t = this,
    n = p.HSApp.App.getApp().floorplan.scene.activeLayer,
    i = e,
    o = !1;
    n.forEachContent((function(n) {

        var a = new f.Vector2(t.canvas.modelPointToScreen(n)),
        r = a.distanceTo(e);
        t.highlightContent(n.id, e, n.outline), r  <=  10  &&  (i = a, o = !0)
    }));
var a = this.context.getScaleFactor();
return o ? (this.hasSnappedToCenter = !0, this.centerPoint.attr({

    fill: "#3DFFC5",
    stroke: "#1c1c1c",
    opacity: .7
}).radius(6 / a), updateMouseTips(ResourceManager.getString("plugin_customizedModeling_tooltip_center_point"), i)) : (this.hasSnappedToCenter = !1, this.resetCenterPointStyle(), updateMouseTips()), new f.Vector2(this.canvas.screenPointToCanvas(i))
}
}, {

key: "highlightContent",
value: function(e, t, n) {

    var i = this.canvas.screenPointToModel(t);
    if (d.HSCore.Util.Math.isPointInPolygon(i, n)) {

        if (!this.highlightBoundMap.get(e)) {

            var o = this.createContentBoundPath(n, "#59a4db");
            this.layer.appendChild(o), this.highlightBoundMap.set(e, o), this.element.push(o)
        }
} else this.layer.removeChild(this.highlightBoundMap.get(e)), this.highlightBoundMap.delete(e)
}
}, {

key: "calcSnapAngle",
value: function(e, t) {

    for (var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 5, i = e, o = 0; o < t.length; o++) {

        var a = t[o],
        r = Math.round(e / a) * a,
        s = r - e;
        if (0  ! ==   r  &&  360  ! ==   r  &&  Math.abs(s) < n) {

            i = r;
            break
        }
}
return i
}
}, {

key: "snapToAngle",
value: function(e, t) {

    var n = 180 * this.canvasStartPos.subtracted(this.canvasCenterPos).angleTo(e.subtracted(this.canvasCenterPos)) / Math.PI,
    i = void 0  ! ==   t ? t : this.calcSnapAngle(n, [30, 45]);
    return {

        snapPos: e.rotated(this.canvasCenterPos, (i - n) * Math.PI / 180),
        snapAngle: i
    }
}
}, {

key: "getParams",
value: function() {

    for (var e = [], t = [], n = 360 - this.angle, i = new f.Vector2(this.content), o = this.content.rotation, a = this.canvas.canvasPointToModel(this.canvasCenterPos), r = 0; r < this.arrayNum - 1; r++) {

        var s = n * (r + 1),
        l = i.rotated(a, s * Math.PI / 180);
        e.push({

            x: l.x,
            y: l.y,
            z: this.content.z
        });
    var c = o - s;
    t.push(c)
}
return {

    position: e,
    rotation: t
}
}
}])
}(p.HSApp.View.SVG.Temp)
}
