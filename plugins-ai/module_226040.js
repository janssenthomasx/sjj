/**
 * Module: module_226040
 * Original ID: 226040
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
s = a(n(690294)),
c = a(n(304883)),
u = a(n(307994)),
p = a(n(474954)),
d = a(n(129166));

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
t.default = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        g(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = c.default.createElement("div", null, c.default.createElement("span", null, ResourceManager.getString("plugin_catalog_diytiles_uploadfail-1")), c.default.createElement("a", {

                onClick: this.props.loadAgain
            }, ResourceManager.getString("plugin_catalog_diytiles_uploadfail-2")), c.default.createElement("span", {

            className: "questionIcon",
            style: {

                backgroundImage: "url(" + u.default.parseURL("question_mark.svg") + ")"
            },
        title: ResourceManager.getString("plugin_catalog_diytiles_guide_title"),
        onClick: this.props.question
    }), c.default.createElement("br", null), c.default.createElement("span", null, this.props.errMsg));
return c.default.createElement(p.default, {

    className: "errorPage",
    show: this.props.show,
    icon: d.default,
    hint: e
})
}
}])
}(c.default.Component)
}
