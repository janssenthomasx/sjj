/**
 * Module: module_167602
 * Original ID: 167602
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
c = o(n(399665)),
u = o(n(410732)),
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
}(t.default = function(e) {

function t(e) {

    var n;
    return (0, a.default)(this, t), (n = p(this, t, [e])).state = {

        selectedcode: "",
        show: !1
    }, n.onSelectedChange = n.onSelectedChange.bind(n), n.onShow = n.onShow.bind(n), n.onHide = n.onHide.bind(n), n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "onSelectedChange",
        value: function(e, t) {

            this.props.onSelectedChange  &&  this.props.onSelectedChange(e, t), this.setState({

                selectedcode: e
            })
    }
}, {

key: "onShow",
value: function() {

    this.setState({

        show: !0,
        selectedcode: this.props.current.regioncode
    })
}
}, {

key: "onHide",
value: function() {

    this.setState({

        show: !1
    })
}
}, {

key: "renderItems",
value: function() {

    var e = "region-list";
    return 1   == =  this.props.regions.length  &&  (e = "region-list hide-region-list"), React.createElement("ul", {

        className: e
    }, this.props.regions.map(function(e) {

    return React.createElement(u.default, {

        key: e.code,
        current: this.props.current,
        selected: e.code   == =  this.state.selectedcode,
        region: e,
        onSelectedChange: this.onSelectedChange
    })
}.bind(this)))
}
}, {

key: "render",
value: function() {

    return React.createElement("span", {

        className: "switch-language unselectable",
        onMouseLeave: this.onHide,
        onMouseEnter: this.onShow
    }, React.createElement(c.default, {

    src: "earth.svg"
}), React.createElement("span", null, this.props.current.displayName), React.createElement("span", {

className: "caret"
}), this.state.show ? this.renderItems() : null)
}
}])
}(React.Component)).propTypes = {

regions: d.default.array,
current: d.default.object,
onSelectedChange: d.default.func
}
}
