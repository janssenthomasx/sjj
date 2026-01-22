/**
 * Module: Ruler
 * Original ID: 898170
 * Exports: Ruler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Ruler = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(304883)),
u = i(n(419812)),
d = n(500992),
p = n(702598);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.Ruler = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t, [e]))._rulerDiv = void 0,
        n._inputDiv = void 0,
        n.isDraggingRuler = !1,
        n.isRotatingRuler = !1,
        n.onMouseMoveEvent = n.onMouseMove.bind(n),
        n.onMouseUpEvent = n.onMouseUp.bind(n),
        n.onAreaValueChange = n.onAreaValueChange.bind(n),
        n.changeOkBtnStatus = n.changeOkBtnStatus.bind(n),
        n.textInput = null,
        n.setTextInputRef = function(e) {

            n.textInput = e
        },
    n.state = {

        buildArea: 0,
        needBuildArea: !0,
        hasBuildArea: !1
    },
n.toolTipShow = !1,
n.data = {

    className: "length-input-control",
    value: 0,
    onValueChange: n.onValueChange.bind(n),
    options: {

        includeUnit: !0,
        readOnly: !1,
        rules: {

            range: {

                min: .001,
                max: 100
            },
        positiveOnly: !0
    }
}
},
n.angle = void 0,
n.canvasWidth = 0,
n.canvasTranslate = {

    x: 0,
    y: 0
},
n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "changeOkBtnStatus",
        value: function(e) {

            var t = +(e.currentTarget.value  ||  0);
            t < 0  &&  (t = 0), this.setState({

                hasBuildArea: !!t
            })
    }
}, {

key: "addListenerEvents",
value: function() {

    document.addEventListener("mousemove", this.onMouseMoveEvent, !1), document.addEventListener("mouseup", this.onMouseUpEvent, !1), this.state.needBuildArea  &&  document.querySelector(".building-area-input").addEventListener("input", this.changeOkBtnStatus)
}
}, {

key: "removeListenerEvents",
value: function() {

    document.removeEventListener("mousemove", this.onMouseMoveEvent, !1), document.removeEventListener("mouseup", this.onMouseUpEvent, !1), this.state.needBuildArea  &&  document.querySelector(".building-area-input").removeEventListener("input", this.changeOkBtnStatus)
}
}, {

key: "show",
value: function(e, t) {

    var n = this;
    $("#ImageScaleRuler").show(), this.toolTipShow = t, this.data.value = e, this.setState({

        buildArea: 0,
        hasBuildArea: !1,
        needBuildArea: t
    }, (function() {

    n.addListenerEvents()
}))
}
}, {

key: "hide",
value: function() {

    $("#ImageScaleRuler").hide(), this.toolTipShow = !1, this.textInput  &&  this.textInput.close(), this.removeListenerEvents()
}
}, {

key: "rulerDiv",
get: function() {

    return this._rulerDiv  ||  (this._rulerDiv = $(".image-ruler-wrapper")), this._rulerDiv
}
}, {

key: "inputDiv",
get: function() {

    return this._inputDiv  ||  (this._inputDiv = $(".length-input-control")), this._inputDiv
}
}, {

key: "setRulerStyle",
value: function(e, t, n) {

    this.angle = t, this.rulerDiv.css("width", "".concat(e, "px")), this.rulerDiv.css("transform", "translate(".concat(n.x, "px, ").concat(n.y, "px) rotate(").concat(t, "deg)")), this.inputDiv.css("transform", "rotate(".concat(-t, "deg)"))
}
}, {

key: "updateCanvasData",
value: function(e, t) {

    this.canvasWidth = e, this.canvasTranslate = t
}
}, {

key: "_getRulerMatrix",
value: function() {

    var e = [1, 0, 0, 0, 1, 0];
    return this.rulerDiv.is(":visible")  &&  (e = this.rulerDiv.css("transform").split("(")[1].split(")")[0].split(", ")), [parseFloat(e[0]), parseFloat(e[1]), parseFloat(e[2]), parseFloat(e[3]), parseFloat(e[4]), parseFloat(e[5])]
}
}, {

key: "updateOnViewBoxChanged",
value: function() {

    if (void 0   == =  this.angle) {

        var e = this._getRulerMatrix()[0];
        this.angle = Math.acos(e) / (Math.PI / 180)
    }
var t = HSApp.App.getApp().getActive2DView().context,
n = HSApp.View.SVG.Util.CanvasPointToScreen(this.canvasTranslate, t),
i = this.canvasWidth * t.getScaleFactor();
this.setRulerStyle(i, this.angle, n), this.startPoint = void 0
}
}, {

key: "onRulerMouseDown",
value: function(e) {

    0   == =  e.button  &&  (this.isDraggingRuler = !0, this.computeStartEndPoint(e))
}
}, {

key: "getNewAngle",
value: function() {

    var e = [this.startPoint.x - this.endPoint.x, this.startPoint.y - this.endPoint.y],
    t = [-1, 0],
    n = e[0] * t[0] + e[1] * t[1],
    i = Math.sqrt(Math.pow(e[0], 2) + Math.pow(e[1], 2)),
    a = Math.sqrt(Math.pow(t[0], 2) + Math.pow(t[1], 2)),
    o = Math.acos(n / i / a) / (Math.PI / 180);
    return e[1] > 0  &&  (o  *=  -1), o
}
}, {

key: "getRadian",
value: function(e) {

    return e * Math.PI / 180
}
}, {

key: "getNewTranslate",
value: function(e, t) {

    var n = {

        x: 0,
        y: 12
    },
i = (n.x + n.x + e) / 2,
a = n.y,
o = e / 2 * Math.cos(this.getRadian(180 + t)) + i,
r = e / 2 * Math.sin(this.getRadian(-t)) + a;
return {

    x: this.startPoint.x - o,
    y: this.startPoint.y - r
}
}
}, {

key: "snapOrthLine",
value: function(e, t) {

    var n = Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2)),
    i = Math.acos((e.x - t.x) / n) / (Math.PI / 180);
    return i < 6  ||  i > 174 ? (e.y = t.y, $("#ImageScaleRuler .image-ruler-orth-line").show()) : i > 84  &&  i < 96 ? (e.x = t.x, $("#ImageScaleRuler .image-ruler-orth-line").show()) : $("#ImageScaleRuler .image-ruler-orth-line").hide(), e
}
}, {

key: "onMouseMove",
value: function(e) {

    if (0   == =  e.button  &&  1   == =  e.buttons  &&  this.moveStart) {

        var t = {

            x: e.clientX,
            y: e.clientY
        },
    n = t.x - this.moveStart.x,
    i = t.y - this.moveStart.y;
    if (this.isDraggingRuler) {

        this.startPoint = {

            x: this.startPointTemp.x + n,
            y: this.startPointTemp.y + i
        }, this.endPoint = {

        x: this.endPointTemp.x + n,
        y: this.endPointTemp.y + i
    };
var a = {

    x: this.translate.x + n,
    y: this.translate.y + i
};
this.setRulerStyle(this.rulerWidth, this.angle, a)
} else if (this.isRotatingRuler) {

this.draggingStartPoint ? (this.startPoint = {

    x: this.startPointTemp.x + n,
    y: this.startPointTemp.y + i
}, this.startPoint = this.snapOrthLine(this.startPoint, this.endPoint)) : (this.endPoint = {

x: this.endPointTemp.x + n,
y: this.endPointTemp.y + i
}, this.endPoint = this.snapOrthLine(this.endPoint, this.startPoint));
var o = Math.sqrt(Math.pow(this.startPoint.x - this.endPoint.x, 2) + Math.pow(this.startPoint.y - this.endPoint.y, 2)),
r = this.getNewAngle();
this.setRulerStyle(o, r, this.getNewTranslate(o, r))
}
}
}
}, {

key: "updateAnchorCSS",
value: function(e) {

    this.isRotatingRuler  &&  e ? (e.target.style.background = "#6BC2FD", e.target.style.border = "1px solid #FFFFFF") : ($("#ImageScaleRuler .anchor").css("background", "#FFFFFF"), $("#ImageScaleRuler .anchor").css("border", "1px solid #19191E"), $("#ImageScaleRuler .image-ruler-orth-line").hide())
}
}, {

key: "onMouseUp",
value: function(e) {

    if (0   == =  e.button  &&  (this.updateAnchorCSS(), this.isDraggingRuler = !1, this.isRotatingRuler = !1, !this.state.needBuildArea)) {

        var t = this._getRulerMatrix(),
        n = {

            x: t[4],
            y: t[5]
        },
    i = parseInt(this.rulerDiv.css("width")),
    a = HSApp.App.getApp().getActive2DView().context;
    this.updateCanvasData(i / a.getScaleFactor(), HSApp.View.SVG.Util.ScreenPointToCanvas(n, a))
}
}
}, {

key: "onMouseWheel",
value: function(e) {

    e.preventDefault();
    var t = HSApp.App.getApp().getActive2DView(),
    n = t.getZoomDelta(e);
    if (n) {

        var i = e.clientX,
        a = e.clientY;
        t.zoom(n, i, a)
    }
}
}, {

key: "computeStartEndPoint",
value: function(e) {

    var t = this._getRulerMatrix(),
    n = t[0],
    i = t[1];
    this.translate = {

        x: t[4],
        y: t[5]
    }, this.angle = Math.acos(n) / (Math.PI / 180);
if (this.rulerWidth = parseInt(this.rulerDiv.css("width")), !this.startPoint) {

    var a = {

        x: this.rulerWidth / 2 * Math.cos(this.getRadian(180 + this.angle)),
        y: this.rulerWidth / 2 * Math.sin(this.getRadian(-this.angle))
    },
o = {

    x: -a.x,
    y: -a.y
};
this.startPoint = {

    x: this.translate.x + this.rulerWidth / 2 + a.x,
    y: this.translate.y + 12 + a.y
}, this.endPoint = {

x: this.translate.x + this.rulerWidth / 2 + o.x,
y: this.translate.y + 12 + o.y
}
}
this.startPointTemp = {

    x: this.startPoint.x,
    y: this.startPoint.y
}, this.endPointTemp = {

x: this.endPoint.x,
y: this.endPoint.y
}, i < 0  &&  (this.angle  *=  -1), this.moveStart = {

x: e.clientX,
y: e.clientY
}
}
}, {

key: "onAnchorStartMouseDown",
value: function(e) {

    0   == =  e.button  &&  (this.draggingStartPoint = !0, this.isRotatingRuler = !0, this.computeStartEndPoint(e), this.updateAnchorCSS(e))
}
}, {

key: "onAnchorEndMouseDown",
value: function(e) {

    0   == =  e.button  &&  (this.draggingStartPoint = !1, this.isRotatingRuler = !0, this.computeStartEndPoint(e), this.updateAnchorCSS(e))
}
}, {

key: "onValueChange",
value: function(e) {

    this.data.value = e.detail.value
}
}, {

key: "resetUI",
value: function() {

    this.hide(), LiveHint.hide(), this.data.value = 0, this.startPoint = void 0, this.endPoint = void 0, this.setState({

        buildArea: 0,
        needBuildArea: !1,
        hasBuildArea: !1
    })
}
}, {

key: "onCancel",
value: function() {

    this.resetUI(), this.props.data.callback(), this._updatePluginStatus("importImgCancel")
}
}, {

key: "_updatePluginStatus",
value: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UnderlayImg);
    null  ==  t  ||  t.updateStatus(e)
}
}, {

key: "onOk",
value: function() {

    var e = this.data.value,
    t = this.state.buildArea;
    if (e > 0  ||  t > 0) {

        var n = parseInt($(".image-ruler-wrapper").css("width"));
        this.resetUI(), this.props.data.callback(e, n, t)
    }
}
}, {

key: "onOkAndUpAdd",
value: function() {

    var e = this.data.value,
    t = this.state.buildArea;
    if (e > 0  ||  t > 0) {

        var n = parseInt($(".image-ruler-wrapper").css("width"));
        this.resetUI(), this.props.data.callback(e, n, t, p.ContinueAddTypeEnum.up)
    }
}
}, {

key: "onOkAndDowAdd",
value: function() {

    var e = this.data.value,
    t = this.state.buildArea;
    if (e > 0  ||  t > 0) {

        var n = parseInt($(".image-ruler-wrapper").css("width"));
        this.resetUI(), this.props.data.callback(e, n, t, p.ContinueAddTypeEnum.down)
    }
}
}, {

key: "closeToolTip",
value: function() {

    this.textInput.close(), this.toolTipShow = !1
}
}, {

key: "onAreaValueChange",
value: function(e) {

    this.state.buildArea  ! ==   e  &&  this.setState({

        buildArea: e
    })
}
}, {

key: "getPopupContainer",
value: function() {

    return document.querySelector(".building-area")
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.hasBuildArea,
    i = t.needBuildArea,
    a = !(!i  ||  n),
    o = c.default.createElement("div", {

        className: "tool-tip-area"
    }, c.default.createElement("div", {

    className: "tool-tip-title"
}, ResourceManager.getString("plugin_underlay_img_tool_tip")), c.default.createElement(HSCatalogLib.IconfontView, {

showType: "hs_xian_guanbi",
iconOnclick: this.closeToolTip.bind(this),
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.3)"
}
})),
r = [HSCore.Util.Unit.LengthUnitTypeEnum.foot, HSCore.Util.Unit.LengthUnitTypeEnum.inch].includes(HSApp.App.getApp().floorplan.displayLengthUnit),
l = c.default.createElement(d.NumberInput, {

    className: "building-area-input",
    unit: r ? "ft²" : "m²",
    min: "0",
    precision: 2,
    onValueChange: function(t) {

        var n = r ? 10.7639104 : 1;
        e.onAreaValueChange(t / n)
    }
});
return this.toolTipShow  &&  (l = c.default.createElement(d.Tooltip, {

    ref: this.setTextInputRef,
    placement: "top",
    trigger: "new",
    getPopupContainer: this.getPopupContainer.bind(this),
    title: o,
    overlayClassName: "underlay-img-tool-rip"
}, l)), c.default.createElement("div", {

className: "image-ruler"
}, c.default.createElement("div", {

className: "image-ruler-wrapper",
onWheel: this.onMouseWheel.bind(this)
}, c.default.createElement("div", {

className: "line-segment-wrapper"
}, c.default.createElement("div", {

className: "line-segment-head-start"
}, c.default.createElement("div", {

className: "line-segment-head-start-line"
})), c.default.createElement("div", {

className: "line-segment"
}), c.default.createElement("div", {

className: "line-segment-head-end"
}, c.default.createElement("div", {

className: "line-segment-head-end-line"
}))), c.default.createElement(u.default, {

data: this.data
}), c.default.createElement("div", {

className: "image-ruler",
onMouseDown: this.onRulerMouseDown.bind(this)
}), c.default.createElement("hr", {

className: "image-ruler-orth-line"
}), c.default.createElement("div", {

className: "anchors-wrapper"
}, c.default.createElement("div", {

className: "anchor anchor-start",
onMouseDown: this.onAnchorStartMouseDown.bind(this)
}, c.default.createElement("div", {

className: "anchor-start-line"
})), c.default.createElement("div", {

className: "anchor anchor-end",
onMouseDown: this.onAnchorEndMouseDown.bind(this)
}, c.default.createElement("div", {

className: "anchor-end-line"
})))), c.default.createElement("div", {

className: "image-ruler-btns"
}, c.default.createElement("div", {

className: "image-ruler-btn-container"
}, i  &&  c.default.createElement("div", {

className: "building-area-container"
}, c.default.createElement("div", {

className: "building-area"
}, c.default.createElement("span", {

className: "area-tip"
}, ResourceManager.getString("plugin_underlay_img_area")), l)), c.default.createElement(d.Button, {

type: "default",
onClick: this.onCancel.bind(this)
}, ResourceManager.getString("cancel")), c.default.createElement(d.Button, {

type: "primary",
disabled: a,
onClick: this.onOk.bind(this)
}, ResourceManager.getString("confirm")), window.DEBUG  &&  c.default.createElement(d.Button, {

type: "primary",
disabled: a,
onClick: this.onOkAndUpAdd.bind(this)
}, "up+1"), window.DEBUG  &&  c.default.createElement(d.Button, {

type: "primary",
disabled: a,
onClick: this.onOkAndDowAdd.bind(this)
}, "down+1"))))
}
}])
}(c.default.Component)
}
