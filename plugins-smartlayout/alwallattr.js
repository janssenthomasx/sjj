/**
 * Module: ALWallAttr
 * Original ID: 756288
 * Exports: WallSvgAttr, TextAttr, StaticEndPointAttr, SnapEndPointAttr, SnapAttr, NormalWallAttr, InvalidTextAttr, InvalidDimensionAttr, FitWallAttr, ErrorEndPointAttr, DimensionShadowAttr, DimensionAttr, DashAttr, AuxiliaryLineAttr, AuxiEndPointAttr, AuxiAttr, ActiveEndPointAttr, ActiveCutLineAttr, ActiveAuxiliaryLineAttr, ALWallAttr
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallSvgAttr = t.TextAttr = t.StaticEndPointAttr = t.SnapEndPointAttr = t.SnapAttr = t.NormalWallAttr = t.InvalidTextAttr = t.InvalidDimensionAttr = t.FitWallAttr = t.ErrorEndPointAttr = t.DimensionShadowAttr = t.DimensionAttr = t.DashAttr = t.AuxiliaryLineAttr = t.AuxiEndPointAttr = t.AuxiAttr = t.ActiveEndPointAttr = t.ActiveCutLineAttr = t.ActiveAuxiliaryLineAttr = t.ALWallAttr = void 0;
var a = o(n(797560));

function i(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function r(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? i(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.WallSvgAttr = {

    fill: {

        normal: {

            normal: "#bebfc3",
            bearing: "#1c1c1c",
            unclosed: "#fce29b",
            low: "#ffffff"
        },
    active: {

        operate: "#135eff",
        hover: "#c0d1ff",
        selected: "#5f91ff"
    }
},
fillOpacity: {

    normal: "100%",
    active: "60%"
},
stroke: {

    normal: "#1c1c1c",
    active: "#396efe"
},
strokeWidth: "1.3px"
},
t.ALWallAttr = {

    targetLayer: {

        fill: {

            normal: "#bebfc3",
            active: "#a9c4ff",
            deActive: "#E6e8ef"
        },
    fillOpacity: {

        normal: "100%",
        active: "60%"
    },
stroke: {

    normal: "#1c1c1c",
    active: "#396efe"
},
strokeWidth: "1.3px"
},
acitveLayer: {
}
},
t.NormalWallAttr = {

    stroke: "#396EFE",
    "stroke-width": "1.3px",
    fill: "#135EFF",
    "fill-opacity": "60%",
    "vector-effect": "non-scaling-stroke"
},
t.FitWallAttr = {

    stroke: "#3DFFC5",
    "stroke-width": "2px",
    fill: "#3DFFC5",
    "fill-opacity": "50%",
    "vector-effect": "non-scaling-stroke"
},
t.ActiveCutLineAttr = {

    stroke: "#1c1c1c ",
    "stroke-width": "1px ",
    "fill-opacity": "50%"
},
t.DimensionAttr = {

    stroke: "#444444",
    "stroke-width": "1px ",
    "vector-effect": "non-scaling-stroke"
},
t.InvalidDimensionAttr = {

    stroke: "#CDCFD5",
    "stroke-width": "1px ",
    "vector-effect": "non-scaling-stroke"
},
t.DimensionShadowAttr = {

    stroke: "#ffffff",
    "stroke-width": "1.6px ",
    "vector-effect": "non-scaling-stroke"
},
t.AuxiAttr = {

    stroke: "#1c1c1c",
    "stroke-width": "1.3px",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
},
t.DashAttr = {

    "stroke-dasharray": "- ",
    stroke: "#A8A8A8",
    "vector-effect": "non-scaling-stroke"
},
t.AuxiliaryLineAttr = {

    "stroke-dasharray": "- ",
    stroke: "#666666",
    "vector-effect": "non-scaling-stroke"
},
t.ActiveAuxiliaryLineAttr = {

    "stroke-dasharray": "- ",
    stroke: "#396EFE",
    "vector-effect": "non-scaling-stroke"
},
t.SnapAttr = {

    stroke: "#3dfcc3",
    "stroke-width": "1.3px",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
};
var l = {

    "stroke-width": "1px",
    "vector-effect": "non-scaling-stroke"
};
t.ActiveEndPointAttr = r(r({
}, l), {
}, {

fill: "#396efe"
}),
t.StaticEndPointAttr = r(r({
}, l), {
}, {

fill: "#ffffff"
}),
t.SnapEndPointAttr = r(r({
}, l), {
}, {

fill: "#3dfcc3"
}),
t.ErrorEndPointAttr = r(r({
}, l), {
}, {

fill: "#eb5e46"
}),
t.AuxiEndPointAttr = r(r({
}, l), {
}, {

fill: "#1c1c1c",
stroke: "#ffffff"
}),
t.TextAttr = {

    fill: "#33353b",
    "text-anchor": "middle",
    "alignment-baseline": "middle",
    stroke: "none",
    "font-size": 12
},
t.InvalidTextAttr = {

    fill: "#CDCFD5",
    "text-anchor": "middle",
    "alignment-baseline": "middle",
    stroke: "none",
    "font-size": 12
}
}
