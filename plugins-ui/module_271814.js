/**
 * Module: module_271814
 * Original ID: 271814
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createTip = a,
t.unmountTip = function() {

    var e = document.querySelector(".".concat("tip-container-in-body"));
    e  &&  ReactDOM.unmountComponentAtNode(e)
};
var o = i(n(520333));

function a(e, t) {

    var n = "tip-container-in-body",
    i = document.querySelector(".".concat(n));
    i  ||  ((i = document.createElement("div")).className = n + " guide-global"),
    document.body.appendChild(i);
    var a = t;
    a  ||  (a = function() {

        for (var e = document.querySelectorAll(".teaching-ability-button-container .teaching-ability-button-wrapper"), t = 0; t < e.length; t++) {

            var n = e[t].getBoundingClientRect();
            if (n.width  &&  n.height) return e[t]
        }
}()),
a  &&  ReactDOM.render(React.createElement(o.default, {

    showStepTip: !0,
    stepTip: {

        tip: e,
        type: "render",
        style: "top",
        ele: a,
        margin: 6
    },
canClose: !0
}), i)
}
window.createTip = a
}
