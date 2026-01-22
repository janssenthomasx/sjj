/**
 * Module: module_23535
 * Original ID: 23535
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.show = t.destroy = void 0;
var o = a(n(186503)),
i = n(167160);
n(111952);
var r = a(n(282730)),
l = (0, o.default)({

    getInitialState: function() {

        return {

            callback: this.props.callback
        }
},
close: function() {

    this.refs.root.handleCancelClick()
},
render: function() {

    var e = React.createElement(r.default, {

        accept: "*/*",
        callback: this.state.callback
    }),
t = ResourceManager.getString("plugin_customizedModeling_cad_import");
return React.createElement(i.PopupWindow, {

    ref: "root",
    windowname: "createnewwishlist",
    headername: t,
    contents: e,
    winwidth: 705,
    submitcall: this.props.callback
})
}
});
t.show = function(e) {

    var t = React.createElement(l, {

        callback: e
    });
ReactDOM.render(t, document.querySelector(".popupcontainer"))
},
t.destroy = function() {

    var e = document.querySelector(".popupcontainer");
    e  &&  ReactDOM.unmountComponentAtNode(e)
}
}
