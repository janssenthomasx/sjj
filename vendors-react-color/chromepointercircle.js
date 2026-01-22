/**
 * Module: ChromePointerCircle
 * Original ID: 985216
 * Exports: ChromePointerCircle
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChromePointerCircle = void 0;
var r = o(n(304883)),
a = o(n(338082));

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var i = t.ChromePointerCircle = function() {

    var e = (0, a.default)({

        default: {

            picker: {

                width: "12px",
                height: "12px",
                borderRadius: "6px",
                boxShadow: "inset 0 0 0 1px #fff",
                transform: "translate(-6px, -6px)"
            }
    }
});
return r.default.createElement("div", {

    style: e.picker
})
};
t.default = i
}
