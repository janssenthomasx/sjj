/**
 * Module: PhotoshopPointerCircle
 * Original ID: 109402
 * Exports: PhotoshopPointerCircle
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PhotoshopPointerCircle = void 0;
var r = o(n(304883)),
a = o(n(338082));

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var i = t.PhotoshopPointerCircle = function(e) {

    var t = e.hsl,
    n = (0, a.default)({

        default: {

            picker: {

                width: "12px",
                height: "12px",
                borderRadius: "6px",
                boxShadow: "inset 0 0 0 1px #fff",
                transform: "translate(-6px, -6px)"
            }
    },
"black-outline": {

    picker: {

        boxShadow: "inset 0 0 0 1px #000"
    }
}
}, {

"black-outline": t.l > .5
});
return r.default.createElement("div", {

    style: n.picker
})
};
t.default = i
}
