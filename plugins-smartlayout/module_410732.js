/**
 * Module: module_410732
 * Original ID: 410732
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(542402)),
u = o(n(399665)),
d = o(n(526209));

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
var m = n(569729);
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t), (n = p(this, t, [e])).state = {

            selected: ""
        }, n.onClick = n.onClick.bind(n), n.onLangSelected = n.onLangSelected.bind(n), n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "onClick",
        value: function() {

            this.props.onSelectedChange  &&  !this.props.selected  &&  this.props.onSelectedChange(this.props.region.code)
        }
}, {

key: "onLangSelected",
value: function(e) {

    this.props.onSelectedChange  &&  this.props.onSelectedChange(this.props.region.code, e)
}
}, {

key: "renderLangItems",
value: function() {

    return React.createElement("ul", {

        className: "lang-list"
    }, this.props.region.langs.map(function(e) {

    return React.createElement(c.default, {

        key: e.code,
        lang: e,
        selected: this.props.region.code   == =  this.props.current.regioncode  &&  e.code   == =  this.props.current.langcode,
        onSelected: this.onLangSelected
    })
}.bind(this)))
}
}, {

key: "render",
value: function() {

    return React.createElement("li", {

        className: this.props.selected ? "selected region-item" : "region-item pointer",
        onClick: this.onClick
    }, React.createElement("span", null, this.props.region.displayName), React.createElement(u.default, {

    src: m
}), this.props.selected ? this.renderLangItems() : null)
}
}])
}(React.Component)).propTypes = {

region: d.default.object,
selected: d.default.bool,
current: d.default.object,
onSelectedChange: d.default.func
}
}
