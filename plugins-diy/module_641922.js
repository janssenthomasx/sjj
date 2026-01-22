/**
 * Module: module_641922
 * Original ID: 641922
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(526209)),
i = a(n(186503));
n(680757);
var r = (0, i.default)({

    propTypes: {

        show: o.default.bool,
        progress: o.default.string,
        hint: o.default.string,
        className: o.default.string
    },
getDefaultProps: function() {

    return {

        show: !0,
        hint: "",
        className: ""
    }
},
render: function() {

    return React.createElement("div", {

        className: "progressBarContainer " + this.props.className + (this.props.show ? "" : " hidden")
    }, React.createElement("div", {

    className: "progressBarContent"
}, React.createElement("div", {

className: "progressBar"
}, React.createElement("div", {

className: "percent",
style: {

    width: this.props.progress
}
})), React.createElement("div", {

className: "100%"   == =  this.props.progress ? "uploadSuccessIcon" : "hidden"
}, React.createElement("span", null))), React.createElement("div", {

className: "hint " + (this.props.hint ? "" : "hidden")
}, this.props.hint))
}
});
t.default = r
}
