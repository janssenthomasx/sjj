/**
 * Module: module_137425
 * Original ID: 137425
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

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var p = 1.4;
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t, [e])).app = void 0,
        n.cmdMgr = void 0,
        n._renderSlot = function() {

            var e = 1.2,
            t = n.state.width + e,
            a = n.state.height + e,
            o = n.state.blockWidth,
            i = n.state.blockHeight,
            r = n.state.width - o + e,
            l = n.state.height - i + e,
            s = "M".concat(e, ", ").concat(a, " L").concat(t, ", ").concat(a, " L").concat(t, ", ").concat(e, " L").concat(e, ", ").concat(e, "Z");
            return l > 0  &&  r > 0  &&  (s = "M".concat(e, ", ").concat(a, " L").concat(t, ", ").concat(a, " L").concat(t, ", ").concat(e, " L").concat(r, ", ").concat(e, " L").concat(r, ", ").concat(l, " L").concat(e, ", ").concat(l, "Z")),
            React.createElement("path", {

                d: s,
                strokeWidth: "".concat(e)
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
    fill: "rgba(243, 208, 14, 0.5)",
    stroke: "rgb(243, 208, 14)",
    style: e
})
},
n._renderSlotLineWidthDimension = function() {

    var e = 1.2,
    t = 1.4 * (n.state.width + e),
    a = 1.4 * (n.state.height + e + 6),
    o = "M".concat(e, ", ").concat(a - 4, " L").concat(e, ", ").concat(a + 4),
    i = "M".concat(e, ", ").concat(a, " L").concat(t, ", ").concat(a, "Z"),
    r = "M".concat(t, ", ").concat(a - 4, " L").concat(t, ", ").concat(a + 4),
    l = (t - 37.2) / 2 - 1;
    return React.createElement("g", null, React.createElement("path", {

        d: o
    }), React.createElement("path", {

    d: i,
    id: "slotLineWidth"
}), React.createElement("path", {

d: r
}), React.createElement("text", {

"text-anchor": "left",
x: "".concat(l > 0 ? l : 0),
y: "".concat(a + 15),
style: {

    font: "11px Verdana, Helvetica, Arial, sans-serif",
    color: "#979797"
}
}, ResourceManager.getString("plugin_customizedModeling_lightslot_a_label") + " " + Math.round(1e3 * n.props.parameters.bLength)))
},
n._renderSlotLineHeightDimension = function() {

    var e = 1.2,
    t = 1.4 * (n.state.width + e + 6),
    a = 1.4 * (n.state.height + e),
    o = "M".concat(t - 4, ", ").concat(a, " L").concat(t + 4, ", ").concat(a, "Z"),
    i = "M".concat(t, ", ").concat(a, " L").concat(t, ", ").concat(e, "Z"),
    r = "M".concat(t - 4, ", ").concat(e, " L").concat(t + 4, ", ").concat(e, "Z");
    return React.createElement("g", null, React.createElement("path", {

        d: o
    }), React.createElement("path", {

    d: i,
    id: "slotLineWidth"
}), React.createElement("path", {

d: r
}), React.createElement("text", {

"text-anchor": "middle",
x: "".concat(t + 5),
y: "".concat((a - e) / 2 + 5),
style: {

    font: "11px Verdana, Helvetica, Arial, sans-serif",
    color: "#979797"
}
}, ResourceManager.getString("plugin_customizedModeling_lightslot_b_label") + " " + Math.round(1e3 * n.props.parameters.aLength)))
},
n._renderFlippedSlot = function() {

    var e = 1.2,
    t = n.state.width + e,
    a = n.state.height + e,
    o = n.state.blockWidth,
    i = n.state.blockHeight,
    r = n.state.height - i + e,
    l = n.state.width - o + e,
    s = "M".concat(e, ", ").concat(t, " L").concat(a, ", ").concat(t, " L").concat(a, ", ").concat(e, " L").concat(e, ", ").concat(e, "Z");
    return l > 0  &&  r > 0  &&  (s = "M".concat(e, ", ").concat(t, " L").concat(a, ", ").concat(t, " L").concat(a, ", ").concat(e, " L").concat(r, ", ").concat(e, " L").concat(r, ", ").concat(l, " L").concat(e, ", ").concat(l, "Z")),
    React.createElement("path", {

        d: s,
        id: "slotLineHeight",
        strokeWidth: "".concat(e)
    })
},
n._renderFlippedSlotLineWidthDimension = function() {

    var e = 1.2,
    t = 1.4 * (n.state.width + e),
    a = 1.4 * (n.state.height + e + 6),
    o = "M".concat(a - 4, ", ").concat(t, " L").concat(a + 4, ", ").concat(t, "Z"),
    i = "M".concat(a, ", ").concat(t, " L").concat(a, ", ").concat(e, "Z"),
    r = "M".concat(a - 4, ", ").concat(e, " L").concat(a + 4, ", ").concat(e, "Z");
    return React.createElement("g", null, React.createElement("path", {

        d: o
    }), React.createElement("path", {

    d: i,
    id: "slotLineWidth"
}), React.createElement("path", {

d: r
}), React.createElement("text", {

"text-anchor": "middle",
x: "".concat(a + 4),
y: "".concat((t - e) / 2 + 6),
style: {

    font: "11px Verdana, Helvetica, Arial, sans-serif",
    color: "#333"
}
}, ResourceManager.getString("plugin_customizedModeling_lightslot_a_label") + " " + Math.round(1e3 * n.props.parameters.bLength)))
},
n._renderFlippedSlotLineHeightDimension = function() {

    var e = 1.2,
    t = 1.4 * (n.state.width + e + 5),
    a = 1.4 * (n.state.height + e),
    o = "M".concat(e, ", ").concat(t - 4, " L").concat(e, ", ").concat(t + 4),
    i = "M".concat(e, ", ").concat(t, " L").concat(a, ", ").concat(t, "Z"),
    r = "M".concat(a, ", ").concat(t - 4, " L").concat(a, ", ").concat(t + 4),
    l = (a - 37.2) / 2 - 1;
    return React.createElement("g", null, React.createElement("path", {

        d: o
    }), React.createElement("path", {

    d: i,
    id: "slotLineWidth"
}), React.createElement("path", {

d: r
}), React.createElement("text", {

"text-anchor": "left",
x: "".concat(l > 0 ? l : 0),
y: "".concat(t + 16),
style: {

    font: "11px Verdana, Helvetica, Arial, sans-serif",
    color: "#333"
}
}, ResourceManager.getString("plugin_customizedModeling_lightslot_b_label") + " " + Math.round(1e3 * n.props.parameters.aLength)))
},
n._renderFlippedLightBand = function() {

    var e = {

        display: n.state.containLightBand ? "block" : "none"
    };
return React.createElement("circle", {

    cx: 5,
    cy: 5,
    r: 4,
    fill: "rgba(243, 208, 14, 0.5)",
    stroke: "rgb(243, 208, 14)",
    style: e
})
},
n.state = {

    width: 300 * (e.parameters.bLength > .2 ? .2 : e.parameters.bLength),
    height: 300 * (e.parameters.aLength > .15 ? .15 : e.parameters.aLength),
    blockWidth: 6,
    blockHeight: 6,
    flipped: e.isFlip,
    containLightBand: e.hasSelsHostLightBands
},
n.app = HSApp.App.getApp(),
n.cmdMgr = n.app.cmdManager,
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.state,
            t = e.width,
            n = e.height,
            a = e.flipped,
            o = e.blockHeight,
            i = {

                display: a ? "none" : "inline-block"
            },
        r = {

            display: a ? "none" : "block",
            position: "absolute",
            left: 62 + t * p,
            top: 68 - o * p
        },
    l = {

        display: a ? "block" : "none",
        position: "absolute",
        left: 78 - n * p,
        bottom: 110 - t * p
    },
s = {

    display: a ? "block" : "none",
    position: "absolute",
    left: 69 - o * p,
    top: 60 + t * p
},
c = (t + 2) * p,
u = (n + 2) * p;
return React.createElement("div", {

    className: "light-slot-panel-body"
}, React.createElement("div", {

className: "ceiling-indicator"
}), React.createElement("div", {

className: "slot",
style: i
}, React.createElement("div", {

style: {

    position: "absolute",
    bottom: 110
}
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: c + 55,
height: u + 25
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)",
transform: "scale(1.4, 1.4)"
}, this._renderSlot()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.4"
}, this._renderSlotLineWidthDimension()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.4"
}, this._renderSlotLineHeightDimension())))), React.createElement("div", {

className: "slot",
style: r
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: "10px",
height: "10px"
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)",
strokeWidth: "1.2"
}, this._renderLightBand()))), React.createElement("div", {

className: "slot-flipped",
style: l
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: u + 55,
height: c + 25
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)",
transform: "scale(1.4, 1.4)"
}, this._renderFlippedSlot()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.4"
}, this._renderFlippedSlotLineWidthDimension()), React.createElement("g", {

stroke: "rgb(151, 151, 151)",
strokeWidth: "0.4"
}, this._renderFlippedSlotLineHeightDimension()))), React.createElement("div", {

className: "slot-flipped",
style: s
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
width: "10px",
height: "10px"
}, React.createElement("g", {

fill: "rgba(174, 215, 250, 0.2)",
stroke: "rgb(85, 172, 238)",
strokeWidth: "1.2"
}, this._renderFlippedLightBand()))))
}
}])
}(React.Component)
}
