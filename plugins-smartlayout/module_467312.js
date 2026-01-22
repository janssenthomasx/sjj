/**
 * Module: module_467312
 * Original ID: 467312
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(282989);
var p = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t, [e])).state = {

            selectedLevel: e.data.level,
            hoveredLevel: void 0
        },
    n.props.data.signal3dPerformanceChanged  &&  n.props.data.signal3dPerformanceChanged.listen(n._onPerformanceChanged, n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_getArrowDegree",
        value: function(e) {

            var t = -62;
            switch (e) {

                case 2:
                t = 0;
                break;
                case 3:
                t = 62
            }
        return t
    }
}, {

key: "_getArrowTransformStyle",
value: function(e) {

    return {

        transform: "rotate(".concat(e, "deg)")
    }
}
}, {

key: "_getArrowStyle",
value: function(e) {

    var t = this._getArrowDegree(e);
    return this._getArrowTransformStyle(t)
}
}, {

key: "_getLevelStyles",
value: function(e, t) {

    var n = "#c2d8ff",
    o = "#327dff",
    a = 1   == =  e ? o : "#f0f0f0",
    i = 2   == =  e ? o : "#e0e0e0",
    r = 3   == =  e ? o : "#c9c9c9";
    return [{

            fill: a = 1   == =  t ? n : a
        }, {

        fill: i = 2   == =  t ? n : i
    }, {

    fill: r = 3   == =  t ? n : r
}]
}
}, {

key: "_onPerformanceChanged",
value: function(e) {

    var t = e.data;
    "low"   == =  t.status  &&  3  ! ==   this.state.selectedLevel  &&  (this.tooltipForStartup = t.startup)
}
}, {

key: "_onLevelClicked",
value: function(e) {

    var t, n = HSApp.Util.EventTrack.instance();
    switch (e) {

        case 1:
        t = "render_speed_level_1_event";
        break;
        case 2:
        t = "render_speed_level_2_event";
        break;
        case 3:
        t = "render_speed_level_3_event"
    }
n.track(HSApp.Util.EventGroupEnum.PerformanceMode, t), this.setState({

    selectedLevel: e
}), this.props.data.onLevelSelected  &&  this.props.data.onLevelSelected(e)
}
}, {

key: "_onLevelHovered",
value: function(e) {

    if (e  ! ==   this.state.hoveredLevel) {

        var t = {

            hoveredLevel: e
        };
    e  >=  1  &&  (t.showTooltip = !1), this.setState(t), this.props.data.onSessionlyNomoreShowStartupHint  &&  this.props.data.onSessionlyNomoreShowStartupHint()
}
}
}, {

key: "_renderLevelTooltipInfo",
value: function() {

    var e = this.state.hoveredLevel,
    t = ResourceManager.getString("render_speed_level_1"),
    n = "tip-container level-tip-container tip-level1";
    switch (e) {

        case 2:
        t = ResourceManager.getString("render_speed_level_2"), n = "tip-container level-tip-container tip-level2";
        break;
        case 3:
        t = ResourceManager.getString("render_speed_level_3"), n = "tip-container level-tip-container tip-level3"
    }
return React.createElement("div", {

    className: n
}, React.createElement("div", {

className: "tip-body level-tip-body"
}, React.createElement("p", null, t)))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this._getArrowStyle(this.state.selectedLevel),
    n = this._getLevelStyles(this.state.selectedLevel, this.state.hoveredLevel);
    return React.createElement("div", {

        id: "performance-3d-container"
    }, React.createElement("div", {

    id: "performanceBoard"
}, React.createElement("svg", {

version: "1.1",
x: "0px",
y: "0px",
viewBox: "0 0 86 34",
style: {

    enableBackground: "new 0 0 86 34"
}
}, React.createElement("g", {

id: "background"
}, React.createElement("g", null, React.createElement("path", {

style: {

    fill: "#F0F0F0"
},
d: "M43, 3C25.879, 3, 12, 16.879, 12, 34h62C74, 16.879, 60.121, 3, 43, 3z"
}))), React.createElement("g", {

id: "levels"
}, React.createElement("g", {

id: "level1",
onMouseEnter: function() {

    return e._onLevelHovered(1)
},
onMouseLeave: function() {

    return e._onLevelHovered(void 0)
},
onClick: function() {

    return e._onLevelClicked(1)
}
}, React.createElement("path", {

style: n[0],
d: "M12.322, 34.04l30.64-0.137L27.615, 7.063c0, 0-6.877, 3.675-11.253, 11.254S12.322, 34.04, 12.322, 34.04z"
})), React.createElement("g", {

id: "level2",
onMouseEnter: function() {

    return e._onLevelHovered(2)
},
onMouseLeave: function() {

    return e._onLevelHovered(void 0)
},
onClick: function() {

    return e._onLevelClicked(2)
}
}, React.createElement("path", {

style: n[1],
d: "M27.325, 7.322l15.637, 26.352L58.335, 7.078c0, 0-6.621-4.118-15.373-4.118S27.325, 7.322, 27.325, 7.322z"
})), React.createElement("g", {

id: "level3",
onMouseEnter: function() {

    return e._onLevelHovered(3)
},
onMouseLeave: function() {

    return e._onLevelHovered(void 0)
},
onClick: function() {

    return e._onLevelClicked(3)
}
}, React.createElement("path", {

style: n[2],
d: "M57.965, 7.185L42.962, 33.903l30.719, 0.015c0, 0, 0.256-7.793-4.12-15.372C65.185, 10.967, 57.965, 7.185, 57.965, 7.185z"
}))), React.createElement("g", {

id: "arrow",
style: t
}, React.createElement("polygon", {

points: "37.975, 25.362 43, 10.603 43, 33.714",
fill: "#fff"
}), React.createElement("polygon", {

points: "48.025, 25.362 43, 10.603 43, 33.714",
fill: "#a1a1a1"
})), React.createElement("g", {

id: "center"
}, React.createElement("g", null, React.createElement("path", {

d: "M43, 24c-5.523, 0-10, 4.477-10, 10h20C53, 28.477, 48.523, 24, 43, 24z",
fill: "#fff"
})))), this.state.hoveredLevel  &&  this._renderLevelTooltipInfo()))
}
}])
}(React.Component);
p.propTypes = {

    level: c.default.number,
    onLevelSelected: c.default.func,
    data: c.default.object
},
p.defaultProps = {

    level: 1,
    onLevelSelected: function() {
    },
data: {
}
}
}
