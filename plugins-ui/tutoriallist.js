/**
 * Module: TutorialList
 * Original ID: 653966
 * Exports: TutorialList
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TutorialList = void 0;
var o = i(n(304883));
t.TutorialList = function(e) {

    var t = e.tutorials;
    return o.default.createElement("div", {

        className: "tutorial-list"
    }, o.default.createElement("ul", null, t.map((function(e, t) {

    return o.default.createElement("li", {

        key: t
    }, o.default.createElement("a", {

    href: e.url,
    target: "_blank",
    rel: "noopener noreferrer"
}, e.title))
}))))
}
}
