/**
 * Module: module_563782
 * Original ID: 563782
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294));
a(269073);
var s = n(a(526209));

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e) {

    var a;
    (0, r.default)(this, t), a = u(this, t, [e]);
    var n = e.data,
    o = n.cancelClick,
    i = n.confirmClick;
    return a.state = {

        close: !1,
        activeStyle: void 0
    }, a.cancelClickCallback = o, a.confirmClickCallback = i, a
}
return (0, c.default)(t, e), (0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data,
            a = t.cancelClick,
            n = t.confirmClick;
            this.cancelClickCallback = a, this.confirmClickCallback = n, this.setState({

                close: !1,
                activeStyle: void 0
            })
    }
}, {

key: "onItemClick",
value: function(e) {

    this.setState({

        activeStyle: e
    })
}
}, {

key: "onHide",
value: function() {

    this.setState({

        close: !0
    })
}
}, {

key: "cancelClick",
value: function() {

    this.onHide(), this.cancelClickCallback()
}
}, {

key: "confirmClick",
value: function() {

    var e = this.state.activeStyle;
    void 0  ! ==   e  &&  (this.onHide(), this.confirmClickCallback(e))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    a = t.close,
    n = t.activeStyle,
    r = "design-style-dialog-wrapper ";
    a  &&  (r  +=  "hidden ");
    return React.createElement("div", {

        className: r
    }, React.createElement("div", {

    className: "design-style-dialog-main"
}, React.createElement("header", {

className: "design-style-header"
}, React.createElement("div", {

className: "design-style-title"
}, ResourceManager.getString("autoRecommend_select_style")), React.createElement("div", {

className: "design-style-close",
onClick: function() {

    return e.cancelClick()
}
})), React.createElement("main", {

className: "design-style-body"
}, React.createElement("section", {

className: "design-style-items"
}, [
["ASAN", "东南亚"],
["Nordic", "北欧"],
["Japan", "日式"],
["european", "欧式"],
["mediterranean", "地中海"],
["chinese", "新中式"],
["modern", "现代"],
["neoclassical", "新古典"],
["US", "美式"],
["Korea", "韩式"]
].map((function(t, a) {

return React.createElement("div", {

    key: a,
    className: "design-style-item ".concat(t[0]   == =  n ? "design-style-item-selected" : ""),
    onClick: function() {

        return e.onItemClick(t[0])
    }
}, t[1])
})))), React.createElement("footer", {

className: "design-style-foot"
}, React.createElement("button", {

type: "button",
onClick: function() {

    return e.cancelClick()
},
className: "design-style-button design-style-cancel-button"
}, ResourceManager.getString("cancel")), React.createElement("button", {

type: "button",
onClick: function() {

    return e.confirmClick()
},
className: "design-style-button design-style-confirm-button ".concat(void 0   == =  n ? "design-style-disabled-button" : "")
}, ResourceManager.getString("confirm")))))
}
}])
}(React.Component)).propTypes = {

data: s.default.object.isRequired
}
}
