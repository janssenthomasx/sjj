/**
 * Module: BlockSwatches
 * Original ID: 846275
 * Exports: BlockSwatches
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BlockSwatches = void 0;
var r = l(n(304883)),
a = l(n(338082)),
o = l(n(845049)),
i = n(581680);

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.BlockSwatches = function(e) {

    var t = e.colors,
    n = e.onClick,
    l = e.onSwatchHover,
    u = (0, a.default)({

        default: {

            swatches: {

                marginRight: "-10px"
            },
        swatch: {

            width: "22px",
            height: "22px",
            float: "left",
            marginRight: "10px",
            marginBottom: "10px",
            borderRadius: "4px"
        },
    clear: {

        clear: "both"
    }
}
});
return r.default.createElement("div", {

    style: u.swatches
}, (0, o.default)(t, (function(e) {

return r.default.createElement(i.Swatch, {

    key: e,
    color: e,
    style: u.swatch,
    onClick: n,
    onHover: l,
    focusStyle: {

        boxShadow: "0 0 4px " + e
    }
})
})), r.default.createElement("div", {

style: u.clear
}))
};
t.default = u
}
