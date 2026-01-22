/**
 * Module: module_916746
 * Original ID: 916746
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    return React.createElement("div", {

        className: "compelete-env-btn-customized"
    }, React.createElement("div", {

    className: "compelete-btn",
    onClick: function() {

        e.data.handleClick()
    }
}, React.createElement("div", {

className: "complete-arrow"
}, React.createElement(r.Icons, {

type: "hs_xian_fanhui",
style: {

    fontSize: "20px"
},
className: "arrow-icon"
})), React.createElement(a.SmartText, {

className: "complete-name"
}, e.data.envName)), e.data.secondName  &&  React.createElement(React.Fragment, null, React.createElement("span", {

className: "vdivider"
}), React.createElement("span", {

className: "complete-second-name ".concat(e.data.secondClass)
}, e.data.secondName)))
};
var a = n(500992),
r = n(678797)
}
