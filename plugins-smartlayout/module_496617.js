/**
 * Module: module_496617
 * Original ID: 496617
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(797560)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(526209));
n(688059);
var d = o(n(511363)),
p = o(n(261204));
o(n(674877));

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var h = t.default = function(e) {

    function t(e) {

        var n;
        (0, i.default)(this, t);
        var o = (n = g(this, t, [e])).props.data;
        return n.state = {

            value: o.sliderData.value
        },
    n.isClickSlider = !1,
    n._app = HSApp.App.getApp(),
    n.listen(e),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.setState({

                value: e.data.sliderData.value
            }), this.unlisten(), this.listen(e)
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.unlisten()
}
}, {

key: "listen",
value: function(e) {

    var t = e.data;
    t.environment   == =  HSFPConstants.Environment.Default  ||  t.environment   == =  HSFPConstants.Environment.Render  ||  t.environment   == =  HSFPConstants.Environment.ManualLighting  ||  t.environment   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  t.environment   == =  HSFPConstants.Environment.CustomizedBackgroundWall  ||  t.environment   == =  HSFPConstants.Environment.CustomizedPlatform  ||  t.environment   == =  HSFPConstants.Environment.NCustomizedCeilingModel  ||  t.environment   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  ||  t.environment   == =  HSFPConstants.Environment.NCustomizedPlatform  ||  t.environment   == =  HSFPConstants.Environment.ConcealedWorkV2 ? this._app.getMain2DView().signalViewBoxChanged.listen(this.updateMainCanvasSliderValue, this) : t.environment   == =  HSFPConstants.Environment.MixPaint  &&  (this.mixpaintCanvas = HSApp.PaintPluginHelper.UI.MixpaintCanvas, this.mixpaintCanvas  &&  this.mixpaintCanvas.viewBoxChanged  &&  this.mixpaintCanvas.signalViewBoxChanged.listen(this.updateMixpaintSliderValue, this))
}
}, {

key: "unlisten",
value: function() {

    this.mixpaintCanvas  &&  this.mixpaintCanvas.viewBoxChanged  &&  this.mixpaintCanvas.signalViewBoxChanged.unlisten(this.updateMixpaintSliderValue, this), this._app  &&  this._app.getMain2DView().signalViewBoxChanged  &&  this._app.getMain2DView().signalViewBoxChanged.unlisten(this.updateMainCanvasSliderValue, this)
}
}, {

key: "updateMixpaintSliderValue",
value: function() {

    if (!this.isClickSlider) {

        var e = this.mixpaintCanvas.zoomValue;
        HSCore.Util.Math.nearlyEquals(e, this.state.value)  ||  this.setState({

            value: e
        })
}
}
}, {

key: "updateAuxCanvasSliderValue",
value: function(e) {

    this._updateViewSliderValue(e, this._app.getAux2DView())
}
}, {

key: "updateMainCanvasSliderValue",
value: function(e) {

    this._updateViewSliderValue(e, this._app.getMain2DView())
}
}, {

key: "_updateViewSliderValue",
value: function(e, t) {

    if (!this.isClickSlider  &&  (!this._app.is3DViewActive()  &&  (!e  ||  e.data.scaleChanged))) {

        var n = t.getMinViewBoxWidth();
        this.setState({

            value: this.props.data.sliderData.options.rules.range.max - Math.log(t.getViewBox().width / n) / Math.log(1.11)
        })
}
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data.disable,
    n = void 0  ! ==   t  &&  t,
    o = (0, a.default)((0, a.default)({

        tooltipClassName: this.props.data.tooltipClassName ? this.props.data.tooltipClassName : "",
        imgShowType: "hs_mian_suoxiao",
        imgNormalColor: this.props.data.useWhiteIcon ? "white" : "#1C1C1C",
        tooltip: this.props.data.zoomOutData.tooltip,
        hasBottomTriangle: !1,
        onclick: this.props.data.zoomOutData.onclick
    }, "tooltipClassName", "dark-arc-tooltip"), "tooltipColor", "dark"),
i = {

    className: "",
    label: "",
    value: this.state.value,
    delay: !1,
    onValueChangeStart: function() {

        e.isClickSlider = !0
    },
onValueChange: function(t) {

    e.props.data.sliderData.onValueChange(t)
},
onValueChangeEnd: function() {

    e.isClickSlider = !1
},
options: {

    readOnly: !1,
    rules: {

        range: {

            min: this.props.data.sliderData.options.rules.range.min,
            max: this.props.data.sliderData.options.rules.range.max
        }
}
}
},
r = (0, a.default)((0, a.default)({

    className: "right-zoomin-button",
    tooltipClassName: this.props.data.tooltipClassName ? this.props.data.tooltipClassName : "",
    imgShowType: "hs_mian_fangda",
    imgNormalColor: this.props.data.useWhiteIcon ? "white" : "#1C1C1C",
    tooltip: this.props.data.zoomInData.tooltip,
    hasBottomTriangle: !1,
    onclick: this.props.data.zoomInData.onclick
}, "tooltipClassName", "dark-arc-tooltip"), "tooltipColor", "dark");
return React.createElement("div", {

    className: "zoom-view-wrapper ".concat(n  &&  "disable")
}, React.createElement("div", {

className: "zoom-view-content"
}, React.createElement(d.default, {

data: o
}), React.createElement(p.default, {

data: i
}), React.createElement(d.default, {

data: r
})))
}
}])
}(React.Component);
h.propTypes = {

    data: u.default.object
},
h.defaultProps = {

    data: {
    }
}
}
