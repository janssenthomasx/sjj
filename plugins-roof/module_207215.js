/**
 * Module: module_207215
 * Original ID: 207215
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(304883)),
o = n(500992);
n(712779);
t.default = function(e) {

    var t,
    n = e.data,
    a = n.node,
    i = n.onValueChange,
    s = a.value,
    l = a.minMax,
    u = void 0   == =  l ? [] : l;
    r.default.useEffect((function() {

        setTimeout((function() {

            "-"  ! ==   s  &&  0  ! ==   s  ||  (t.value = "-")
        }), 0)
}), [s]);
var c = function(e) {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "propertybar_angle_adjust_event", {

        IF_env: HSApp.App.getApp().activeEnvironmentId,
        value: e
    }),
0   == =  e ? setTimeout((function() {

    t.value = "-"
}), 0) : i(e)
};
return r.default.createElement("div", {

    className: "property-bar-roof-angle-input"
}, r.default.createElement("span", {

className: "property-bar-label"
}, ResourceManager.getString("plugin_right_propertybar_angle")), r.default.createElement("div", {

className: "angle-input"
}, r.default.createElement(o.NumberInput, {

unit: "˚",
autoSelect: !0,
value: s,
min: u[0],
max: u[1],
onValueChange: function(e) {

    return c(e)
},
ref: function(e) {

    t = e
}
})))
}
}
