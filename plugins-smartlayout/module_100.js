/**
 * Module: module_100
 * Original ID: 100
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.closeTips = function() {

    var e = l();
    i.default.render(React.createElement(React.Fragment, null), e)
},
t.showTips = function(e) {

    var t,
    n = l(),
    o = function() {

        i.default.render(React.createElement(React.Fragment, null), n)
    };
e.autoClose  &&  setTimeout((function() {

    return o()
}), 1e3 * (null  ! ==   (t = e.duration)  &&  void 0  ! ==   t ? t : 5));
i.default.render(React.createElement(s, (0, a.default)({
}, e, {

onClose: o
})), n)
};
var a = o(n(332541)),
i = o(n(276033));
n(13258);
var r = n(678797),
l = function() {

    var e = document.getElementById("task_popup_container");
    return e  ||  ((e = document.createElement("div")).id = "task_popup_container", document.body.appendChild(e)),
    e
};

function s(e) {

    var t,
    n = e.arrowPosition ? "task_tip_".concat(e.arrowPosition, "_arrow") : "",
    o = {

        left: e.rec.x,
        top: e.rec.y
    };
switch (e.arrowPosition) {

    case "bottom":
    o.top  -=  50,
    o.width = e.rec.width,
    o.justifyContent = "center";
    break;
    case "top":
    o.justifyContent = "center",
    o.width = e.rec.width,
    o.top  +=  e.rec.height + 10;
    break;
    case "left":
    o.alignItems = "center",
    o.height = e.rec.height,
    o.left  +=  e.rec.width + 10;
    break;
    case "right":
    o.alignItems = "center",
    o.height = e.rec.height,
    t = !0
}
return React.createElement("div", {

    className: "task_wrapper_container",
    style: o
}, React.createElement("div", {

className: "task_wrapper_inside ".concat(n, " ").concat(t ? "task_wrapper_left_fix" : "")
}, React.createElement("div", {

className: "content_wrapper"
}, React.createElement("span", null, e.contentMdsKeyValue)), e.canClose  &&  React.createElement("div", {

className: "img_wrapper"
}, React.createElement(r.Icons, {

type: "hs_xian_guanbi",
className: "task_arrow",
onClick: e.onClose
}))))
}
}
