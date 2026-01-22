/**
 * Module: module_404753
 * Original ID: 404753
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
n(177119);
a(n(333682));
var c = a(n(116870)),
d = a(n(444824)),
u = a(n(839776)),
p = a(n(700582)),
g = a(n(530298)),
f = a(n(511753)),
h = a(n(28751));

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var _ = 1.4,
v = HSApp.Util.Core.define("hsw.plugin.customizedmodeling"),
C = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = m(this, t, [e]))._renderSlot = function() {

            var e = n.state.width + 1,
            t = n.state.height + 1,
            a = n.state.width - 6 + 1,
            o = n.state.height - 12 + 1,
            i = "M".concat(1, ", ").concat(t, " L").concat(e, ", ").concat(t, " L").concat(e, ", ").concat(1, " L").concat(1, ", ").concat(1, "Z");
            return o > 0  &&  a > 0  &&  (i = "M".concat(1, ", ").concat(t, " L").concat(e, ", ").concat(t, " L").concat(e, ", ").concat(1, " L").concat(a, ", ").concat(1, " L").concat(a, ", ").concat(o, " L").concat(1, ", ").concat(o, "Z")),
            React.createElement("path", {

                d: i
            })
    },
n._renderLightBand = function() {

    var e = {

        display: n.state.containLightBand ? "block" : "none"
    };
return React.createElement("circle", {

    cx: 5,
    cy: 5,
    r: 4,
    fill: "rgba(174, 215, 250, 0.6)",
    stroke: "rgb(85, 172, 238)",
    style: e
})
},
n._renderSlotLineWidthDimension = function() {

    var e = .5,
    t = 1.4 * (n.state.width + e),
    a = 1.4 * (n.state.height + e + 6),
    o = "M".concat(e, ", ").concat(a, " L").concat(t, ", ").concat(a, "Z");
    return React.createElement("g", null, React.createElement("g", {

        id: "左箭头",
        stroke: "none",
        "stroke-width": "0.5",
        fill: "none",
        "fill-rule": "evenodd"
    }, React.createElement("g", {

    id: "控件样式",
    transform: "translate(-229.000000, " + "".concat(1.4 * (n.state.height + e + 6) - 185 - 8) + ")",
    fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "238 189 229 193.5 238 198"
}))), React.createElement("path", {

d: o,
id: "slotLineWidth"
}), React.createElement("g", {

id: "右箭头",
stroke: "none",
"stroke-width": "0.5",
fill: "none",
"fill-rule": "evenodd"
}, React.createElement("g", {

id: "控件样式",
transform: "translate(" + "".concat(-229 + t - 7) + ", " + "".concat(1.4 * (n.state.height + e + 6) - 185 - 8) + ")",
fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "229 189 229 198 238 193.5"
}))), React.createElement("text", {

"text-anchor": "middle",
x: "".concat((t - 9.5) / 2 - 1),
y: "".concat(a + 11),
style: {

    font: "9px Verdana, Helvetica, Arial, sans-serif",
    color: "#979797"
}
}, Math.round(1e3 * n.currentLightSlotWidth)))
},
n._renderSlotLineHeightDimension = function() {

    var e = .5,
    t = 1.4 * (n.state.width + e + 6),
    a = 1.4 * (n.state.height + e),
    o = "M".concat(t, ", ").concat(a, " L").concat(t, ", ").concat(e, "Z");
    return React.createElement("g", null, React.createElement("g", {

        id: "上箭头",
        stroke: "none",
        "stroke-width": "0.5",
        fill: "none",
        "fill-rule": "evenodd"
    }, React.createElement("g", {

    id: "控件样式",
    transform: "translate(" + "".concat(-239 + t - 4) + ", " + "".concat(-178) + ")",
    fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "243.5 178 239 187 248 187"
}))), React.createElement("path", {

d: o,
id: "slotLineWidth"
}), React.createElement("g", {

id: "下箭头",
stroke: "none",
"stroke-width": "0.5",
fill: "none",
"fill-rule": "evenodd"
}, React.createElement("g", {

id: "控件样式",
transform: "translate(" + "".concat(-249 + t - 4) + ", " + "".concat(-191 + a - 7) + ")",
fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "249 191 253.5 200 258 191"
}))), React.createElement("text", {

"text-anchor": "middle",
x: "".concat(t + 5),
y: "".concat((a - e) / 2 + 5),
style: {

    font: "9px Verdana, Helvetica, Arial, sans-serif",
    color: "#979797"
}
}, Math.round(1e3 * n.currentLightSlotHeight)))
},
n._renderFlippedSlot = function() {

    var e = n.state.width + 1,
    t = n.state.height + 1,
    a = n.state.height - 12 + 1,
    o = n.state.width - 6 + 1,
    i = "M".concat(1, ", ").concat(e, " L").concat(t, ", ").concat(e, " L").concat(t, ", ").concat(1, " L").concat(1, ", ").concat(1, "Z");
    return o > 0  &&  a > 0  &&  (i = "M".concat(1, ", ").concat(e, " L").concat(t, ", ").concat(e, " L").concat(t, ", ").concat(1, " L").concat(a, ", ").concat(1, " L").concat(a, ", ").concat(o, " L").concat(1, ", ").concat(o, "Z")),
    React.createElement("path", {

        d: i,
        id: "slotLineHeight"
    })
},
n._renderFlippedSlotLineWidthDimension = function() {

    var e = .5,
    t = 1.4 * (n.state.width + e),
    a = 1.4 * (n.state.height + e + 6),
    o = "M".concat(a, ", ").concat(t, " L").concat(a, ", ").concat(e, "Z");
    return React.createElement("g", null, React.createElement("g", {

        id: "上箭头",
        stroke: "none",
        "stroke-width": "0.5",
        fill: "none",
        "fill-rule": "evenodd"
    }, React.createElement("g", {

    id: "控件样式",
    transform: "translate(" + "".concat(-239 + a - 4) + ", " + "".concat(-178) + ")",
    fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "243.5 178 239 187 248 187"
}))), React.createElement("path", {

d: o,
id: "slotLineWidth"
}), React.createElement("g", {

id: "下箭头",
stroke: "none",
"stroke-width": "0.5",
fill: "none",
"fill-rule": "evenodd"
}, React.createElement("g", {

id: "控件样式",
transform: "translate(" + "".concat(-249 + a - 4) + ", " + "".concat(-191 + t - 7) + ")",
fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "249 191 253.5 200 258 191"
}))), React.createElement("text", {

"text-anchor": "middle",
x: "".concat(a + 4),
y: "".concat((t - e) / 2 + 6),
style: {

    font: "9px Verdana, Helvetica, Arial, sans-serif",
    color: "#333"
}
}, Math.round(1e3 * n.currentLightSlotWidth)))
},
n._renderFlippedSlotLineHeightDimension = function() {

    var e = .5,
    t = 1.4 * (n.state.width + e + 5),
    a = 1.4 * (n.state.height + e),
    o = "M".concat(e, ", ").concat(t, " L").concat(a, ", ").concat(t, "Z");
    return React.createElement("g", null, React.createElement("g", {

        id: "左箭头",
        stroke: "none",
        "stroke-width": "0.5",
        fill: "none",
        "fill-rule": "evenodd"
    }, React.createElement("g", {

    id: "控件样式",
    transform: "translate(-229.000000, " + "".concat(-185 + t - 8) + ")",
    fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "238 189 229 193.5 238 198"
}))), React.createElement("path", {

d: o,
id: "slotLineWidth"
}), React.createElement("g", {

id: "右箭头",
stroke: "none",
"stroke-width": "0.5",
fill: "none",
"fill-rule": "evenodd"
}, React.createElement("g", {

id: "控件样式",
transform: "translate(" + "".concat(-229 + a - 7) + ", " + "".concat(-185 + t - 8) + ")",
fill: "#979797"
}, React.createElement("polygon", {

id: "Fill-1",
points: "229 189 229 198 238 193.5"
}))), React.createElement("text", {

"text-anchor": "middle",
x: "".concat((a - 9.5) / 2 - 1),
y: "".concat(t + 12),
style: {

    font: "9px Verdana, Helvetica, Arial, sans-serif",
    color: "#333"
}
}, Math.round(1e3 * n.currentLightSlotHeight)))
},
n._renderFlippedLightBand = function() {

    var e = {

        display: n.state.containLightBand ? "block" : "none"
    };
return React.createElement("circle", {

    cx: 5,
    cy: 5,
    r: 4,
    fill: "rgba(174, 215, 250, 0.6)",
    stroke: "rgb(85, 172, 238)",
    style: e
})
},
n._getLightSlotMsgData = function() {

    var e = 100 * n.currentLightSlotWidth,
    t = 100 * n.currentLightSlotHeight,
    a = [{

            x: 0,
            y: 0
        },
    {

        x: e,
        y: 0
    },
{

    x: e,
    y: t
},
{

    x: e - 2,
    y: t
},
{

    x: e - 2,
    y: 4
},
{

    x: 0,
    y: 4
}],
o = 4;
return t  <=  4  &&  (a = [{

        x: 0,
        y: 0
    }, {

    x: e,
    y: 0
}, {

x: e,
y: 4
}, {

x: 0,
y: 4
}], o = 2),
{

    profile: a,
    width: e,
    height: t,
    lightBandPosIndex: o
}
},
n.state = {

    width: e.data.width,
    height: e.data.height,
    flipped: e.data.flipped,
    containLightBand: e.data.containLightBand,
    commandName: e.data.commandName
},
n._getLightSlotMsgData = n._getLightSlotMsgData.bind(n),
n.currentLightSlotWidth = .15,
n.currentLightSlotHeight = .07,
n.selectedIndex = e.data.flipped ? 1 : 0,
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {
        }
}, {

key: "render",
value: function() {

    var e = this,
    t = {

        display: this.state.flipped ? "inline-block" : "none"
    },
n = {

    display: this.state.flipped ? "block" : "none",
    position: "absolute",
    left: 93 + this.state.width / 2 * _,
    top: 58
},
a = {

    display: this.state.flipped ? "none" : "block",
    position: "absolute",
    left: 98 - this.state.height * _,
    bottom: 86 - this.state.width * _
},
o = {

    display: this.state.flipped ? "none" : "block",
    position: "absolute",
    left: 72,
    top: 79 + this.state.width / 2 * _
},
i = (this.state.width + 2) * _,
r = (this.state.height + 2) * _,
l = {

    label: ResourceManager.getString("plugin_customizedModeling_lightband_flip"),
    btns: [{

            src: [f.default, h.default]
        }, {

        src: [p.default, g.default]
    }],
onchange: function(t) {

    b.flip(), v.UI.postUIMessage(e.state.commandName, "flip", {
    }), e.selectedIndex = t
},
selectedIndex: e.selectedIndex
},
s = {

    className: "",
    label: ResourceManager.getString("plugin_customizedModeling_lightslot_width_label"),
    value: this.currentLightSlotWidth,
    delay: !1,
    options: {

        unitType: "mm",
        displayDigits: 0,
        includeUnit: !0,
        readOnly: !1,
        startFromMin: !0,
        tips: "",
        rules: {

            range: {

                min: .06,
                max: .5
            },
        positiveOnly: !0
    }
},
onValueChangeStart: function() {
},
onValueChange: function(t) {

    e.currentLightSlotWidth = t.detail.value;
    var n = 100 * e.currentLightSlotWidth,
    a = 100 * e.currentLightSlotHeight;
    b.updateSize(n, a)
},
onValueChangeEnd: function(t) {

    v.UI.postUIMessage(e.state.commandName, "createslot", e._getLightSlotMsgData())
}
},
m = {

    className: "",
    label: ResourceManager.getString("plugin_customizedModeling_lightslot_height_label"),
    value: this.currentLightSlotHeight,
    delay: !1,
    options: {

        unitType: "mm",
        displayDigits: 0,
        includeUnit: !0,
        readOnly: !1,
        startFromMin: !0,
        tips: "",
        rules: {

            range: {

                min: .04,
                max: .5
            },
        positiveOnly: !0
    }
},
onValueChangeStart: function() {
},
onValueChange: function(t) {

    e.currentLightSlotHeight = t.detail.value;
    var n = 100 * e.currentLightSlotWidth,
    a = 100 * e.currentLightSlotHeight;
    b.updateSize(n, a)
},
onValueChangeEnd: function(t) {

    v.UI.postUIMessage(e.state.commandName, "createslot", e._getLightSlotMsgData())
}
},
y = {

    label: ResourceManager.getString("plugin_manuallighting_tab_lightband"),
    checkedChildren: ResourceManager.getString("toolbar_toggleCeiling_yes"),
    unCheckedChildren: ResourceManager.getString("toolbar_toggleCeiling_no"),
    value: this.state.containLightBand,
    onValueChange: function(t) {

        b.updateLightband(t), v.UI.postUIMessage(e.state.commandName, "showLightBand", {

            show: t
        })
}
};
return React.createElement("div", {

    className: "panel-wrap"
}, React.createElement("div", {

className: "panel-title"
}, ResourceManager.getString("plugin_customizedModeling_lightslot_preview_title")), React.createElement(u.default, {

data: l
}), React.createElement(c.default, {

id: "content_contextmenu_ceiling",
data: y
}), React.createElement(d.default, {

data: s
}), React.createElement(d.default, {

data: m
}), React.createElement("div", {

className: "panel-body"
}, React.createElement("div", {

className: "ceiling-indicator"
}), React.createElement("div", {

className: "slot",
style: t
}, React.createElement("div", {

style: {

    position: "absolute",
    bottom: 87
}
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: i + 30,
height: r + 20
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)",
transform: "scale(1.4, 1.4)"
}, this._renderSlot()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.2"
}, this._renderSlotLineWidthDimension()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.2"
}, this._renderSlotLineHeightDimension())))), React.createElement("div", {

className: "slot",
style: n
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: "10px",
height: "10px"
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)"
}, this._renderLightBand()))), React.createElement("div", {

className: "slot-flipped",
style: a
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: r + 30,
height: i + 20
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)",
transform: "scale(1.4, 1.4)"
}, this._renderFlippedSlot()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.2"
}, this._renderFlippedSlotLineWidthDimension()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.2"
}, this._renderFlippedSlotLineHeightDimension()))), React.createElement("div", {

className: "slot-flipped",
style: o
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: "10px",
height: "10px"
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)"
}, this._renderFlippedLightBand())))))
}
}])
}(React.Component),
b = t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "create",
        value: function(t) {

            var n = document.getElementById("ui-container");
            if (n  &&  !document.getElementById("light-slot-preview-panel")) {

                var a = document.createElement("div");
                a.setAttribute("id", "light-slot-preview-panel"), a.className = "light-slot-preview-panel", n.appendChild(a);
                var o = {

                    commandName: t.commandName,
                    width: 3 * (t.width > 20 ? 20 : t.width),
                    height: 3 * (t.height > 20 ? 20 : t.height),
                    flipped: t.flip,
                    containLightBand: t.hasLightBand
                };
            e.instance = ReactDOM.render(React.createElement(C, {

                data: o
            }), a)
    }
}
}, {

key: "updateState",
value: function(t) {

    e.instance  &&  (e.instance.commandName = t.commandName, e.instance.currentLightSlotWidth = t.width / 100, e.instance.currentLightSlotHeight = t.height / 100, e.instance.setState({

        width: 3 * (t.width > 20 ? 20 : t.width)
    }), e.instance.setState({

    height: 3 * (t.height > 20 ? 20 : t.height)
}), e.instance.setState({

flipped: t.flip
}), e.instance.setState({

containLightBand: t.hasLightBand
}))
}
}, {

key: "updateSize",
value: function(t, n) {

    e.instance  &&  (e.instance.currentLightSlotWidth = t / 100, e.instance.currentLightSlotHeight = n / 100, e.instance.setState({

        width: 3 * (t > 20 ? 20 : t)
    }), e.instance.setState({

    height: 3 * (n > 20 ? 20 : n)
}))
}
}, {

key: "updateLightband",
value: function(t) {

    e.instance  &&  e.instance.setState({

        containLightBand: t
    })
}
}, {

key: "flip",
value: function(t) {

    null  ==  t  &&  (t = !e.instance.state.flipped), e.instance  &&  (e.instance.selectedIndex = t ? 1 : 0, e.instance.setState({

        flipped: t
    }))
}
}, {

key: "createLightBand",
value: function(t) {

    e.instance  &&  e.instance.setState({

        containLightBand: t
    })
}
}, {

key: "destroy",
value: function() {

    var t = document.getElementById("light-slot-preview-panel");
    t  &&  (ReactDOM.unmountComponentAtNode(t), t.parentNode.removeChild(t), e.instance = void 0)
}
}])
}()
}
