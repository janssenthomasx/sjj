/**
 * Module: Questionnaire
 * Original ID: 264375
 * Exports: Questionnaire
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Questionnaire = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(304883)),
u = n(538639),
d = n(900616);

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
n(807095);
var h = c.default.createElement(d.LoadingOutlined, {

    style: {

        fontSize: 48
    },
spin: !0
});
t.Questionnaire = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e])).state = {

            loading: !0
        },
    n.onLoad = n.onLoad.bind(n),
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            window.addEventListener("message", this.messageListener, !1), setTimeout((function() {

                e.onLoad()
            }), 2e3)
    }
}, {

key: "componentWillUnmount",
value: function() {

    window.removeEventListener("message", this.messageListener, !1)
}
}, {

key: "onLoad",
value: function() {

    this.setState({

        loading: !1
    })
}
}, {

key: "messageListener",
value: function(e) {

    if (e.data  &&  "closeIframe"   == =  e.data.eType) this.props.close()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.loading,
    n = "https://".concat(HSApp.Config.EZHOME_HOST, "/questionnaire");
    return c.default.createElement("div", {

        className: "questionnaire-iframe-wrapper full"
    }, t  &&  c.default.createElement("div", {

    className: "questionnaire-loading-wrapper"
}, c.default.createElement(u.Spin, {

size: "large",
indicator: h,
spinning: t
})), c.default.createElement("div", {

className: "beginner-guide-new-close",
onClick: function() {

    e.props.close()
}
}), c.default.createElement("iframe", {

className: "questionnaire-iframe",
src: n,
onError: this.onLoad,
onLoad: this.onLoad
}))
}
}])
}(c.default.Component)
}
