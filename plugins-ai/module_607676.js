/**
 * Module: module_607676
 * Original ID: 607676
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
u = a(n(245036)),
p = a(n(515347)),
d = a(n(673385)),
g = a(n(447802)),
f = a(n(53067)),
m = a(n(488356)),
h = a(n(866373));

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
n(656502);
var C = [d.default,
    g.default,
    f.default,
    m.default,
    h.default];
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = y(this, t, [e])).guideData = void 0,
        n.pageUp = function() {

            n.state.currentGuideIndex > 0  &&  n.setState({

                currentGuideIndex: n.state.currentGuideIndex - 1
            })
    },
n.pageDown = function() {

    n.state.currentGuideIndex < n.guideData.length - 1  &&  n.setState({

        currentGuideIndex: n.state.currentGuideIndex + 1
    })
},
n.state = {

    currentGuideIndex: 0
},
n.guideData = [{

        icon: "Pinhua_guideline_01.svg",
        tip: "plugin_catalog_diytiles_guide1"
    },
{

    icon: "Pinhua_guideline_02.svg",
    tip: "plugin_catalog_diytiles_guide2"
},
{

    icon: "Pinhua_guideline_03.svg",
    tip: "plugin_catalog_diytiles_guide3"
},
{

    icon: "Pinhua_guideline_04.svg",
    tip: "plugin_catalog_diytiles_guide4"
},
{

    icon: "Pinhua_guideline_05.svg",
    tip: "plugin_catalog_diytiles_guide5"
}],
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this,
            t = this.guideData[this.state.currentGuideIndex],
            n = C[this.state.currentGuideIndex];
            return c.default.createElement("div", {

                className: "userguide"
            }, c.default.createElement("div", {

            className: "guideContainer"
        }, c.default.createElement("div", {

        className: "arrow",
        style: {

            backgroundImage: "url(" + u.default+")"
        },
    onClick: this.pageUp
}), c.default.createElement("div", {

className: "guide"
}, c.default.createElement("div", {

className: "icon",
style: {

    backgroundImage: "url(" + n + ")"
}
}), c.default.createElement("div", {

className: "tip"
}, ResourceManager.getString(t.tip)), c.default.createElement("ul", {

className: "stateGroup"
}, this.guideData.map((function(t, n) {

var a = n   == =  e.state.currentGuideIndex ? "active" : "";
return c.default.createElement("li", {

    key: n,
    className: a
})
})))), c.default.createElement("div", {

className: "arrow",
style: {

    backgroundImage: "url(" + p.default+")"
},
onClick: this.pageDown
})), c.default.createElement("div", {

className: "footer"
}, c.default.createElement("button", {

type: "button",
onClick: this.props.next,
className: "btn btn-primary actionButton"
}, ResourceManager.getString("userStrings_gotittext"))))
}
}])
}(c.default.Component)
}
