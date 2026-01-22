/**
 * Module: module_418860
 * Original ID: 418860
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(797560)),
l = i(n(684190)),
s = i(n(999944)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(690294)),
p = i(n(304883)),
g = n(500992),
h = i(n(952952));
n(738536);
var f = n(185445),
m = n(518193);

function v(e, t) {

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

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function A(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
var S = {

    layerHeight: 2.8,
    doorHeight: 2.2,
    windowHeight: 1.6,
    windowfloorHeight: .85,
    bayWindowHeight: 1.6,
    bayWindowfloorHeight: .5
};
t.default = function(e) {

    function t(e) {

        var n;
        return (0, l.default)(this, t),
        (n = A(this, t, [e])).props = e,
        n._unit = "m",
        n._unitParam = 1,
        n.state = y(y({
        }, S), {
    }, {

    focusKey: -1,
    visible: !1
}),
n
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "show",
        value: function() {

            this._unit = m.HSApp.App.getApp().floorplan.displayLengthUnit, this._unitParam = (0, f.getUnitParam)(), this.setState(y(y({
            }, S), {
        }, {

        focusKey: -1,
        visible: !0
    }))
}
}, {

key: "hide",
value: function() {

    this.setState({

        visible: !1
    })
}
}, {

key: "_onCloseBtnClick",
value: function() {

    var e, t;
    this.hide(), null   == =  (e = (t = this.props).onClose)  ||  void 0   == =  e  ||  e.call(t)
}
}, {

key: "getHeights",
value: function() {

    return this.state
}
}, {

key: "_getSetting",
value: function() {

    var e = this,
    t = this.state,
    n = t.layerHeight,
    i = t.doorHeight,
    a = t.windowHeight,
    o = t.windowfloorHeight,
    r = t.bayWindowHeight,
    l = t.bayWindowfloorHeight,
    s = t.focusKey;
    return [{

            title: ResourceManager.getString("setting_cad_height_layer"),
            value: n,
            max: HSConstants.Constants.MAX_WALL_3D_HEIGHT,
            min: HSConstants.Constants.MIN_WALL_3D_HEIGHT,
            onValueChange: function(t) {

                return e.setState({

                    layerHeight: t
                })
        }
}, {

title: ResourceManager.getString("setting_cad_height_door"),
value: i,
max: 6.5,
min: 1,
outOfWallTips: ResourceManager.getString("setting_cad_height_door_tips"),
onValueChange: function(t) {

    return e.setState({

        doorHeight: t
    })
}
}, {

title: ResourceManager.getString("setting_cad_height_window"),
value: a,
relatedValue: o,
max: 2.8,
min: .2,
outOfWallTips: ResourceManager.getString("setting_cad_height_window_tips"),
onValueChange: function(t) {

    return e.setState({

        windowHeight: t
    })
}
}, {

title: ResourceManager.getString("setting_cad_height_window_floor"),
value: o,
relatedValue: a,
max: n,
min: 0,
outOfWallTips: ResourceManager.getString("setting_cad_height_window_tips"),
onValueChange: function(t) {

    return e.setState({

        windowfloorHeight: t
    })
}
}, {

title: ResourceManager.getString("setting_cad_height_baywindow"),
value: r,
relatedValue: l,
max: 2.8,
min: .1,
outOfWallTips: ResourceManager.getString("setting_cad_height_baywindow_tips"),
onValueChange: function(t) {

    return e.setState({

        bayWindowHeight: t
    })
}
}, {

title: ResourceManager.getString("setting_cad_height_baywindow_floor"),
value: l,
relatedValue: r,
max: n,
min: 0,
outOfWallTips: ResourceManager.getString("setting_cad_height_baywindow_tips"),
onValueChange: function(t) {

    return e.setState({

        bayWindowfloorHeight: t
    })
}
}].map((function(t, i) {

return p.default.createElement(h.default, {

    key: i,
    title: t.title,
    value: t.value,
    max: t.max,
    min: t.min,
    focus: i   == =  s,
    relatedValue: t.relatedValue,
    layerHeight: n,
    unit: e._unit,
    unitParam: e._unitParam,
    outOfWallTips: t.outOfWallTips  ||  void 0,
    onValueChange: t.onValueChange,
    onEnter: function(n, a) {

        var o = i + (a ? 1 : 0);
        o < 6 ? e.setState({

            focusKey: o
        }) : e.setState({

        focusKey: -1
    }), a  &&  t.onValueChange(n)
}
})
}))
}
}, {

key: "render",
value: function() {

    var e = this;
    if (!this.state.visible) return null;
    var t = this._getSetting();
    return p.default.createElement("div", {

        className: "cad-setting-dialog-wrapper"
    }, p.default.createElement("div", {

    className: "cad-setting-dialog-overLay"
}), p.default.createElement("div", {

className: "cad-setting-dialog-main"
}, p.default.createElement("div", {

className: "cad-setting-dialog-head"
}, p.default.createElement("span", {

className: "cad-setting-dialog-title"
}, ResourceManager.getString("cad_height_setting")), p.default.createElement("span", {

onClick: this._onCloseBtnClick.bind(this)
}, p.default.createElement(g.IconfontView, {

customClass: "cad-setting-dialog-close-btn",
showType: "hs_xian_guanbi",
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), p.default.createElement("div", {

className: "cad-setting-dialog-content"
}, p.default.createElement(g.Scroll, {

option: {

    suppressScrollX: !0
},
className: "cad-setting-scrollbar"
}, t)), p.default.createElement("div", {

className: "cad-setting-dialog-bottom"
}, p.default.createElement(g.Button, {

className: "cad-setting-dialog-button cad-setting-dialog-button-save",
type: "primary",
onClick: (0, o.default)(a.default.mark((function t() {

    return a.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            return t.next = 1, e.props.onCommit();
            case 1:
            case "end":
            return t.stop()
        }
}), t)
})))
}, ResourceManager.getString("setting_generate_floorplan")), p.default.createElement(g.Button, {

className: "cad-setting-dialog-button cad-setting-dialog-button-cancel",
type: "primary",
onClick: this.props.onCommitUnderlayImg
}, ResourceManager.getString("setting_generate_underlay_img")))))
}
}])
}(p.default.Component)
}
