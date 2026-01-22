/**
 * Module: SliderPointer
 * Original ID: 661538
 * Exports: SliderPointer
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SliderPointer = void 0;
var r = o(n(304883)),
a = o(n(338082));

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var i = t.SliderPointer = function(e) {

    var t = e.direction,
    n = (0, a.default)({

        default: {

            picker: {

                width: "18px",
                height: "18px",
                borderRadius: "50%",
                transform: "translate(-9px, -1px)",
                backgroundColor: "rgb(248, 248, 248)",
                boxShadow: "0 1px 4px 0 rgba(0, 0, 0, 0.37)"
            }
    },
vertical: {

    picker: {

        transform: "translate(-3px, -9px)"
    }
}
}, {

vertical: "vertical"   == =  t
});
return r.default.createElement("div", {

    style: n.picker
})
};
t.default = i
}
