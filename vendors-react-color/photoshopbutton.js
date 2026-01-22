/**
 * Module: PhotoshopButton
 * Original ID: 98991
 * Exports: PhotoshopButton
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PhotoshopButton = void 0;
var r = o(n(304883)),
a = o(n(338082));

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var i = t.PhotoshopButton = function(e) {

    var t = e.onClick,
    n = e.label,
    o = e.children,
    i = e.active,
    l = (0, a.default)({

        default: {

            button: {

                backgroundImage: "linear-gradient(-180deg, #FFFFFF 0%, #E6E6E6 100%)",
                border: "1px solid #878787",
                borderRadius: "2px",
                height: "20px",
                boxShadow: "0 1px 0 0 #EAEAEA",
                fontSize: "14px",
                color: "#000",
                lineHeight: "20px",
                textAlign: "center",
                marginBottom: "10px",
                cursor: "pointer"
            }
    },
active: {

    button: {

        boxShadow: "0 0 0 1px #878787"
    }
}
}, {

active: i
});
return r.default.createElement("div", {

    style: l.button,
    onClick: t
}, n  ||  o)
};
t.default = i
}
