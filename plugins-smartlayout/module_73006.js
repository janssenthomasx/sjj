/**
 * Module: module_73006
 * Original ID: 73006
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = r;
var a = o(n(526209)),
i = o(n(733673));

function r(e) {

    var t = e.activeToolbar,
    n = e.toolbars,
    o = {

        display: e.visible ? "block" : "none"
    };
return React.createElement("div", {

    id: "floorplannerToolbar",
    className: "unselectable",
    style: o
}, n.map((function(n) {

return React.createElement(i.default, {

    key: n.name,
    isActive: n   == =  t,
    toolbar: n,
    showSecondToolbar: e.showSecondToolbar,
    signalToolbarHover: e.signalToolbarHover,
    toolTipSignalHook: e.toolTipSignalHook
})
})))
}
r.propTypes = {

    activeToolbar: a.default.object,
    toolbars: a.default.array.isRequired,
    visible: a.default.bool.isRequired
},
r.defaultProps = {

    activeToolbar: null
}
}
