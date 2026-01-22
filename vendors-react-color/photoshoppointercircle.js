/**
 * Module: PhotoshopPointerCircle
 * Original ID: 218830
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
var i = t.PhotoshopPointerCircle = function() {

    var e = (0, a.default)({

        default: {

            triangle: {

                width: 0,
                height: 0,
                borderStyle: "solid",
                borderWidth: "4px 0 4px 6px",
                borderColor: "transparent transparent transparent #fff",
                position: "absolute",
                top: "1px",
                left: "1px"
            },
        triangleBorder: {

            width: 0,
            height: 0,
            borderStyle: "solid",
            borderWidth: "5px 0 5px 8px",
            borderColor: "transparent transparent transparent #555"
        },
    left: {

        Extend: "triangleBorder",
        transform: "translate(-13px, -4px)"
    },
leftInside: {

    Extend: "triangle",
    transform: "translate(-8px, -5px)"
},
right: {

    Extend: "triangleBorder",
    transform: "translate(20px, -14px) rotate(180deg)"
},
rightInside: {

    Extend: "triangle",
    transform: "translate(-8px, -5px)"
}
}
});
return r.default.createElement("div", {

    style: e.pointer
}, r.default.createElement("div", {

style: e.left
}, r.default.createElement("div", {

style: e.leftInside
})), r.default.createElement("div", {

style: e.right
}, r.default.createElement("div", {

style: e.rightInside
})))
};
t.default = i
}
