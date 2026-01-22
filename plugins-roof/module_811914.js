/**
 * Module: module_811914
 * Original ID: 811914
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = i;
var r = a(n(526209)),
o = a(n(827717));

function i(e) {

    var t = e.helpbar;
    return React.createElement("div", {

        id: "floorplannerHelpbar",
        className: "unselectable"
    }, React.createElement(o.default, {

    key: t.name,
    helpbar: t,
    signalRefreshHelpUi: e.signalRefreshHelpUi
}))
}
i.propTypes = {

    helpbar: r.default.object.isRequired
}
}
