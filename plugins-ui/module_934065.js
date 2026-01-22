/**
 * Module: module_934065
 * Original ID: 934065
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(797560)),
a = i(n(304883));

function r(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function s(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? r(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(328139);
t.default = function(e) {

    var t = e.showNextStepTip,
    n = e.step,
    i = e.position,
    o = e.nextStepTip,
    r = e.hideNextbtn;
    if (!t  ||  !n) return null;
    var l = n.imageurl,
    c = n.txt,
    u = n.title,
    d = n.arrowPosition;
    return a.default.createElement("div", {

        className: "stepTip",
        style: s({
        }, i)
}, l  &&  a.default.createElement("img", {

className: "imageTip",
src: l
}), a.default.createElement("div", {

className: "content ".concat(!l  &&  "no-img")
}, !!u  &&  a.default.createElement("div", {

className: "title"
}, u), a.default.createElement("div", {

className: "tipTxt"
}, c), !r  &&  a.default.createElement("div", {

className: "nextBtn",
onClick: o
}, ResourceManager.getString("plugin_guide_step_tip_next_btn")), d  &&  a.default.createElement("div", {

className: "dialog-arrow " + d
})))
}
}
