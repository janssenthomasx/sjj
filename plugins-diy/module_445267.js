/**
 * Module: module_445267
 * Original ID: 445267
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));
n(328498);
var c = a(n(808083)),
d = a(n(551715)),
u = a(n(59742)),
p = a(n(554555));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var h = n(126088),
m = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t);
        var a = (n = g(this, t, [e])).props.data;
        return n.state = {

            show: !(!a  ||  !a.show)  &&  a.show,
            command: a  &&  a.show ? a.command : "",
            onClose: a ? a.onClose : void 0,
            operationCancel: a.onCancel,
            operationApply: a.onApply,
            operationNext: a.onNext,
            labelButton: !(!a  ||  !a.labelButton)  &&  a.labelButton,
            items: n.props.items
        },
    n._detailPage = new u.default,
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "createDetailPageFromCommand",
        value: function() {

            var e, t, n = this.state.items;
            switch (this.state.command) {

                case "command_line":
                case "command_arch":
                case "command_fillet":
                case "command_rect":
                case "command_circle":
                case "command_polygon":
                e = this._detailPage.createDetailPageByItems(n, this.state.command), t = React.createElement(p.default, {

                    labelParam: {

                        command: this.state.command,
                        labelButton: !1
                    }
            });
        break;
        case "command_molding":
        t = React.createElement(p.default, {

            labelParam: {

                tips: [{

                        data: ResourceManager.getString("plugin_customizedModeling_molding")
                    }],
            command: this.state.command,
            labelButton: !0,
            onCancel: this.close.bind(this),
            onApply: this.state.operationApply
        }
});
break;
case "command_sweep":
t = React.createElement(p.default, {

    labelParam: {

        tips: [{

                data: ResourceManager.getString("plugin_customizedModeling_sweep")
            }, {

            data: ResourceManager.getString("plugin_customizedModeling_sweep_select")
        }],
command: this.state.command,
labelButton: !0,
onCancel: this.close.bind(this),
onApply: this.state.operationApply
}
});
break;
case "command_group":
t = React.createElement(p.default, {

    labelParam: {

        tips: [{

                data: ResourceManager.getString("plugin_customizedModeling_select_group_element")
            }],
    command: this.state.command,
    labelButton: !0,
    onCancel: this.close.bind(this),
    onApply: this.state.operationApply
}
});
break;
case "command_lineraid":
case "command_radioraid":
t = React.createElement(p.default, {

    labelParam: {

        tips: [{

                data: ResourceManager.getString("plugin_customizedModeling_select_face")
            }],
    command: this.state.command,
    labelButton: !0,
    onCancel: this.close.bind(this),
    onApply: this.state.operationApply
}
})
}
return {

    detailPage: e,
    labelPage: t
}
}
}, {

key: "close",
value: function() {

    ReactDOM.unmountComponentAtNode(document.querySelector("#propertyplane-label-part")), this.setState({

        show: !1
    }), this.state.onClose()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.createDetailPageFromCommand(),
    n = t.detailPage,
    a = t.labelPage;
    return React.createElement("div", {

        id: this.state.show ? "diy_property_plane" : "diy_property_plane_hide",
        className: "".concat(this.props.command, "_property_plane")
    }, React.createElement("div", {

    className: "property_plane_header"
}, React.createElement("span", {

className: "header_name"
}, d.default.property), React.createElement("span", {

className: "property_plane_close",
onClick: function() {

    return e.close()
}
}, React.createElement(c.default, {

src: h
}))), React.createElement("div", {

className: "command_label_container"
}, React.createElement("div", {

id: "command_label",
className: "".concat(this.state.command, "_label")
}, a)), React.createElement("div", {

className: "detail_divider"
}), React.createElement("div", {

className: "diy_property_plane_content"
}, n))
}
}])
}(React.Component),
y = function(e) {

    var t = document.getElementById(e);
    if (t) {

        var n = t.getElementsByTagName("input")[0];
        if (n) return n
    }
};
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "create",
        value: function(t) {

            var n = document.getElementById("ui-container");
            if (n) {

                var a = document.getElementById("diy_property_plane_container");
                if (!a) {

                    this._rootElement = a;
                    var o = document.createElement("div");
                    o.setAttribute("id", "diy_property_plane_container"), o.className = "diy_property_plane_container", n.appendChild(o), e.instance = ReactDOM.render(React.createElement(m, {

                        data: t
                    }), o)
            }
    }
}
}, {

key: "update",
value: function(t) {

    var n = t.items;
    n  &&  (n.forEach((function(e, t) {

        void 0   == =  e.order  &&  (e.order = 1e3 + t)
    })), n.sort((function(e, t) {

    return e.order - t.order
}))), e.instance  &&  (e.instance.setState({

show: t.show
}), e.instance.setState({

command: t.command
}), e.instance.setState({

labelButton: t.labelButton
}), e.instance.setState({

operationCancel: t.onCancel
}), e.instance.setState({

operationApply: t.onApply
}), e.instance.setState({

operationNext: t.onNext
}), n  &&  e.instance.setState({

items: n
}))
}
}, {

key: "updateInputValue",
value: function(e, t, n) {

    var a = y(e);
    if (!n  &&  a) {

        var o = parseFloat(t);
        t = 10 * parseFloat(o.toFixed(1)), a.value = Math.abs(t)
    }
}
}, {

key: "updateMultInputValue",
value: function(e, t, n) {

    if ((t = t.replace(/[ \s]/g, "")).match(/(-?\d+(\.\d?)?)[, \s]+(-?\d+(\.\d?)?)/gi)  &&  !n) {

        var a = t.split(", ");
        e.forEach((function(e, t) {

            var n = y(e);
            if (n) {

                n.trueValue = a[t];
                var o = parseFloat(a[t]);
                o = 10 * parseFloat(o.toFixed(1)), n.value = Math.abs(o)
            }
    }))
}
}
}])
}()
}
