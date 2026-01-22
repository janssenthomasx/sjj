/**
 * Module: CameraClip
 * Original ID: 235387
 * Exports: CameraClip
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CameraClip = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883),
u = n(538639),
d = n(554926);
n(485618);
var p = n(295190),
g = n(500992),
m = n(909751),
h = n(32071);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.CameraClip = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = f(this, t, [e])).boundLength = void 0,
        n.signal = void 0,
        n.onClipEnableChange = function(e) {

            n.setState({

                clipEnable: e
            }, (function() {

            e  &&  n.onClipValueChange(n.state.clipValue)
        }));
    var t = HSApp.App.getApp().cmdManager,
    o = (0, h.getCurrentCamera)(),
    a = t.createCommand(HSFPConstants.CommandType.ChangeCameraClip, [o]);
    t.execute(a),
    t.receive("update_clip_enable", {

        value: e
    }),
t.complete()
},
n.onClipValueChange = function(e) {

    if (n.state.clipEnable) {

        e  &&  e.detail  &&  (e = e.detail.value),
        e = e ? parseInt(e) : 0,
        isNaN(e)  &&  (e = 0),
        n.setState({

            clipValue: e
        });
    var t = HSApp.App.getApp().cmdManager,
    o = (0, h.getCurrentCamera)(),
    a = t.createCommand(HSFPConstants.CommandType.ChangeCameraClip, [o]);
    t.execute(a),
    t.receive("update_clip_value", {

        value: e
    }),
t.complete()
}
},
n.onClipInputBlur = function(e) {

    HSApp.App.getApp().userTrackLogger.push(d.userTrackId, {

        description: "调整相机剪切:".concat(e),
        activeSection: "SparkPic.RightPanel",
        group: HSFPConstants.LogGroupTypes.SparkPic
    }, {
})
},
n.signal = (0, h.getRefreshSignal)(),
n.signal.listen(n._cameraRefresh, n),
n.onClipEnableChange = n.onClipEnableChange.bind(n);
var o = (0, h.getCurrentFirstViewCamera)();
return n.state = {

    clipValue: o ? Number.parseInt(100 * o.near + "", 10) : 1,
    clipEnable: !!o  &&  !!o.clip
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentWillUnmount",
        value: function() {

            this.signal.unlisten(this._cameraRefresh, this)
        }
}, {

key: "_cameraRefresh",
value: function() {

    var e = (0, h.getCurrentFirstViewCamera)();
    this.setState({

        clipValue: e ? Number.parseInt(100 * e.near + "", 10) : 1,
        clipEnable: !!e  &&  !!e.clip
    })
}
}, {

key: "buildSliderData",
value: function(e) {

    var t = this,
    n = HSApp.App.getApp().floorplan.scene.bound;
    this.boundLength = Math.ceil(100 * Math.sqrt(Math.pow(n.width, 2) + Math.pow(n.height, 2)));
    var o = {

        controller: {

            onValueChanged: this.onClipValueChange.bind(this),
            onValueChangeEnd: function() {

                return t.onClipInputBlur(e)
            }
    },
value: e  ||  0,
options: {

    readOnly: !this.state.clipEnable,
    rules: {

        positiveOnly: !0,
        range: {

            checkMax: !1,
            checkMin: !0,
            max: this.boundLength > 500 ? this.boundLength : d.CAMERA.MAX_CLIP_VALUE,
            min: d.CAMERA.MIN_CLIP_VALUE
        }
}
}
};
return o.inputData = {

    className: "",
    value: o.value,
    onValueChange: o.controller.onValueChanged,
    onValueChangeEnd: o.controller.onValueChangeEnd,
    options: {

        unitType: " ",
        displayDigits: 0,
        readOnly: o.options.readOnly,
        rules: {

            range: {

                min: o.options.rules.range.min,
                max: o.options.rules.range.max,
                checkMin: o.options.rules.checkMin,
                checkMax: o.options.rules.checkMax
            },
        positiveOnly: o.options.rules.positiveOnly
    }
}
}, o
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.clipValue,
    o = e.clipEnable,
    a = this.buildSliderData(t);
    return React.createElement("div", {

        className: "camera-clip" + (o ? "" : " disable-clip")
    }, React.createElement("div", {

    className: "title",
    style: {

        position: "relative"
    }
}, React.createElement("span", null, ResourceManager.getString("plugin_render_style_viewport_clip")), React.createElement(m.InfoPopover, {

data: {

    text: "render_camera_clip_hint",
    anchor: "topLeft",
    items: [{

            icon: n(788820),
            label: ""
        }]
}
}), React.createElement(u.Switch, {

className: "camera-clip-switch",
checked: o,
onChange: this.onClipEnableChange
})), o  &&  React.createElement("div", {

className: "content camera-clip-slider"
}, React.createElement(u.Row, null, React.createElement(u.Col, {

span: 15
}, React.createElement("div", {

className: "slide-name"
}, ResourceManager.getString("render_camera_clip_depth_without_unittype")))), React.createElement(u.Row, null, React.createElement(u.Col, {

span: 24,
className: "camera-clip-slider-container"
}, React.createElement(g.Slider, {

min: a.options.rules.range.min,
max: a.options.rules.range.max,
step: 1,
value: t,
onChange: a.controller.onValueChanged,
onAfterChange: a.controller.onValueChangeEnd,
tooltipVisible: !1,
sliderHandleMaskColor: "#6B6C6D"
}), React.createElement(p.LengthInput, {

data: a.inputData
})))))
}
}])
}(c.PureComponent)
}
