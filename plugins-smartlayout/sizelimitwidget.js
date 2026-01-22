/**
 * Module: SizeLimitWidget
 * Original ID: 949659
 * Exports: SizeLimitWidget
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SizeLimitWidget = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(304883));
n(289738);
var u = n(678797),
d = n(500992);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.SizeLimitWidget = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e]))._isDisableTip = !1,
        n.state = {

            value: e.data.getValue()
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onClick",
        value: function(e) {

            var t = this,
            n = new HSApp.Util.Storage("hsw.plugin.sizelimit");
            if (this._isDisableTip = n.get("disable_tip"), this._isDisableTip  ||  this.props.data.getValue()) this.onSureClick();
            else {

                var o = {

                    "font-weight": "600"
                };
            d.Modal.basic({

                title: ResourceManager.getString("size_limit_unlock"),
                content: c.default.createElement("div", null, c.default.createElement("text", null, ResourceManager.getString("size_limit_content_1"), c.default.createElement("text", {

                    style: o
                }, ResourceManager.getString("size_limit_content_2")), ResourceManager.getString("size_limit_content_3")), c.default.createElement("text", {

                style: {

                    "font-size": "12px"
                }
        }, ResourceManager.getString("size_limit_content_4"), c.default.createElement("text", {

        style: o
    }, ResourceManager.getString("size_limit_content_5")), ResourceManager.getString("size_limit_content_6"))),
okButtonContent: ResourceManager.getString("messageDialog_OK"),
hideCancelButton: !0,
onOk: function() {

    t.onSureClick(), n.set("disable_tip", t._isDisableTip), d.Modal.close("basic")
},
checkbox: {

    checkboxText: ResourceManager.getString("hot_key_duplicate_content_no_tip"),
    callback: function(e) {

        t._isDisableTip = e
    }
}
})
}
}
}, {

key: "onSureClick",
value: function() {

    this.props.data.onClick(), this.setState({

        value: this.props.data.getValue()
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data.getImgStr(),
    n = this.props.data.getText();
    return c.default.createElement(d.Tooltip, {

        placement: "top",
        trigger: "hover",
        title: n,
        color: "dark"
    }, c.default.createElement("div", {

    className: "statusbar-float-right size-limit",
    onClick: function(t) {

        e.onClick(t)
    }
}, c.default.createElement(u.Icons, {

type: t
})))
}
}])
}(c.default.Component)
}
