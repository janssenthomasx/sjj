/**
 * Module: ChromePointer
 * Original ID: 759608
 * Exports: ChromePointer
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChromePointer = void 0;
var r = o(n(304883)),
a = o(n(338082));

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var i = t.ChromePointer = function() {

    var e = (0, a.default)({

        default: {

            picker: {

                width: "12px",
                height: "12px",
                borderRadius: "6px",
                transform: "translate(-6px, -1px)",
                backgroundColor: "rgb(248, 248, 248)",
                boxShadow: "0 1px 4px 0 rgba(0, 0, 0, 0.37)"
            }
    }
});
return r.default.createElement("div", {

    style: e.picker
})
};
t.default = i
}
