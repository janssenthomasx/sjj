/**
 * Module: InfoPopover
 * Original ID: 909751
 * Exports: PopoverInfo, InfoPopover
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PopoverInfo = t.InfoPopover = void 0;
var a = o(n(126007)),
i = o(n(474653)),
r = o(n(690294)),
l = o(n(999944)),
s = o(n(684190)),
c = n(304883),
u = n(538639),
d = n(500992);

function p(e, t, n) {

    return t = (0, i.default)(t),
    (0, a.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, i.default)(e).constructor) : t.apply(e, n))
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
n(404830);
t.PopoverInfo = (0, l.default)((function e() {

    (0, s.default)(this, e), this.text = void 0, this.anchor = "top", this.items = []
})),
t.InfoPopover = function(e) {

    function t(e) {

        return (0, s.default)(this, t),
        p(this, t, [e])
    }
return (0, r.default)(t, e),
(0, l.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.data,
            n = e.children,
            o = e.overlayClassName,
            a = Array();
            t.items  &&  t.items.forEach((function(e) {

                var t = React.createElement("div", {

                    className: "image-item"
                }, React.createElement("div", {

                style: {

                    backgroundImage: "url(".concat(e.icon, ")")
                },
            className: "image-main"
        }), e.label  &&  React.createElement("div", {

        className: "image-caption"
    }, ResourceManager.getString(e.label)));
a.push(t)
}));
var i = t.items  &&  1  ! ==   t.items.length  &&  0  ! ==   t.items.length ? "" : " max-one-item-class";
return React.createElement(u.Popover, {

    content: React.createElement("div", {

        className: "render-popover-tooltip-general" + i
    }, t.text  &&  React.createElement("div", {

    className: "tooltip-content"
}, ResourceManager.getString(t.text)), a  &&  a.length > 0  &&  React.createElement("div", {

className: "images-group"
}, a)),
trigger: "hover",
arrowPointAtCenter: !0,
placement: t.anchor,
overlayClassName: o + " base-popover-overwrap-dark"
}, !n  &&  React.createElement(d.IconfontView, {

showType: "hs_shuxingmianban_jieshibai",
customStyle: {

    fontSize: "16px"
}
}), n)
}
}])
}(c.Component)
}
