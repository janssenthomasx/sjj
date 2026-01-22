/**
 * Module: PhotoshopPreviews
 * Original ID: 514074
 * Exports: PhotoshopPreviews
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PhotoshopPreviews = void 0;
var r = o(n(304883)),
a = o(n(338082));

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var i = t.PhotoshopPreviews = function(e) {

    var t = e.rgb,
    n = e.currentColor,
    o = (0, a.default)({

        default: {

            swatches: {

                border: "1px solid #B3B3B3",
                borderBottom: "1px solid #F0F0F0",
                marginBottom: "2px",
                marginTop: "1px"
            },
        new: {

            height: "34px",
            background: "rgb(" + t.r + ", " + t.g + ", " + t.b + ")",
            boxShadow: "inset 1px 0 0 #000, inset -1px 0 0 #000, inset 0 1px 0 #000"
        },
    current: {

        height: "34px",
        background: n,
        boxShadow: "inset 1px 0 0 #000, inset -1px 0 0 #000, inset 0 -1px 0 #000"
    },
label: {

    fontSize: "14px",
    color: "#000",
    textAlign: "center"
}
}
});
return r.default.createElement("div", null, r.default.createElement("div", {

    style: o.label
}, "new"), r.default.createElement("div", {

style: o.swatches
}, r.default.createElement("div", {

style: o.new
}), r.default.createElement("div", {

style: o.current
})), r.default.createElement("div", {

style: o.label
}, "current"))
};
t.default = i
}
