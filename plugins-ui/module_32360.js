/**
 * Module: module_32360
 * Original ID: 32360
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(697449);
t.default = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        c(this, t, [e])
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getListFromLocalStorage",
        value: function() {

            if (localStorage.getItem("fpIndex0")) {

                for (var e = new Array, t = 0; t < 10  &&  localStorage.getItem("fpIndex" + t); t++) e.push(localStorage.getItem("fpIndex" + t));
                return e
            }
        return new Array
    }
}, {

key: "render",
value: function() {

    var e = this,
    t = [],
    n = this.getListFromLocalStorage();
    if (n.length > 0) {

        t.push(React.createElement("div", {

            className: "search-history-title"
        }, ResourceManager.getString("plugin_fpCollection_search_history")));
    for (var i = function() {

        var i = n[o].slice(0, n[o].indexOf("+")),
        a = n[o].slice(n[o].indexOf("+") + 1),
        r = e.props.cityIdMap.get(i);
        t.push(React.createElement("div", {

            className: "search-history-item",
            key: o,
            onMouseDown: function() {

                e.props.handleClickSearchItem(r, i, a)
            }
    }, React.createElement("span", {

    className: "city"
}, i), a  &&  React.createElement("span", {

className: "neighborName"
}, a)))
}, o = n.length - 1; o  >=  0; o--) i()
}
return React.createElement("div", {

    className: "search-history-container ".concat(this.props.status)
}, t)
}
}])
}(React.Component)
}
