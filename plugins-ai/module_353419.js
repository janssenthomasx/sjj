/**
 * Module: module_353419
 * Original ID: 353419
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
u = a(n(28394)),
p = a(n(173122)),
d = a(n(607676));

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
var m = "pinhua-userguidereaded";
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).ref = void 0,
        n.onGuideFinish = function() {

            $.cookie(m, !0),
            n.setState({

                guideReaded: !0
            })
    },
n.resetGuideReadState = function() {

    $.cookie(m, !1),
    n.setState({

        guideReaded: !1
    })
},
n.close = function() {

    n.ref.handleCancelClick()
},
n.state = {

    guideReaded: $.cookie(m)
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e, t, n = this;
            return this.state.guideReaded ? (e = c.default.createElement(p.default, {

                onLoad: this.close,
                needGuide: this.resetGuideReadState
            }), t = ResourceManager.getString("plugin_catalog_diytiles_upload_title")) : (e = c.default.createElement(d.default, {

            next: this.onGuideFinish
        }), t = ResourceManager.getString("plugin_catalog_diytiles_guide_title")), c.default.createElement(u.default, {

        ref: function(e) {

            return n.ref = e
        },
    windowname: "create-new-wishlist",
    headername: t,
    contents: e,
    winwidth: 500
})
}
}])
}(c.default.Component)
}
