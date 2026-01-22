/**
 * Module: module_128782
 * Original ID: 128782
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(420799)),
o = a(n(304883)),
i = n(500992);
n(885202);
t.default = function(e) {

    var t = e.data,
    n = t.defaultKey,
    a = t.options,
    s = t.onChange,
    l = t.calcArea,
    u = [HSCore.Util.Unit.LengthUnitTypeEnum.foot,
        HSCore.Util.Unit.LengthUnitTypeEnum.inch].includes(HSApp.App.getApp().floorplan.displayLengthUnit);
    return o.default.createElement("div", {

        className: "property-bar-dropdownarealist-container"
    }, o.default.createElement("div", null, o.default.createElement(i.Select, {

    className: "DropDownAreaList-select",
    onChange: function(e) {

        s  &&  s(e)
    },
dropdownClassName: "dropdownarealist-popdom",
hideCurrent: !0,
noBorder: !0,
tooltip: {

    text: a.find((function(e) {

        return e.id   == =  n
    })).tooltipText,
icon: "hs_shuxingmianban_xiangqing",
hoverIcon: "hs_shuxingmianban_xiangqinghover"
},
value: n
}, a  &&  (0, r.default)(a).map((function(e) {

return n = (t = e).label, a = t.id, o.default.createElement(i.Option, {

    key: a,
    value: a,
    title: n
}, o.default.createElement(i.SmartText, null, n));
var t, n, a
})))), o.default.createElement("div", {

className: "dropdownarealist-area"
}, o.default.createElement(i.SmartText, {

className: "dropdownarealist-area-value"
}, l(n)), o.default.createElement(i.SmartText, {

className: "dropdownarealist-area-unit"
}, u ? "ft²" : "m²")))
}
}
