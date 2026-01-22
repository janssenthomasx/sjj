/**
 * Module: module_805013
 * Original ID: 805013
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
c = a(n(304883));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t);
        var a = (n = u(this, t, [e])).props.data,
        i = a.items,
        r = a.emptyDesc;
        return n.state = {

            items: i,
            emptyDesc: r
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.state.items,
            t = [],
            n = "";
            return e.forEach((function(e) {

                var n = [];
                if (e.hasTagField) e.items.forEach((function(e) {

                    e.needInput ? (n.push(c.default.createElement("span", {

                        className: "tagItemName"
                    }, e.dispName)), n.push(c.default.createElement("span", {

                    className: "tagItemLabel"
                }, e.inputFieldLabel + ":")), n.push(c.default.createElement("span", null, e.textExpression))) : n.push(c.default.createElement("span", {

                className: "tagItemName"
            }, e.dispName))
    }));
else if (e.items.length > 0) {

    for (var a = e.items[0], o = 1; o < e.items.length; o++) a  +=  ", " + e.items[o];
    n.push(c.default.createElement("span", {

        className: "tagItemName"
    }, a))
}
t.push(c.default.createElement("div", {

    className: "tagItem"
}, c.default.createElement("span", {

className: "tagItemLabelFixWidth"
}, e.label + ":"), n))
})), n = 0  ==  e.length ? c.default.createElement("div", {

className: "emptyLabel"
}, this.state.emptyDesc) : "", c.default.createElement("div", {

className: "tagInfo"
}, t, c.default.createElement("div", {

className: "tagBtnItem"
}, n))
}
}], [{

key: "getDerivedFromProps",
value: function(e, t) {

    var n = e.data,
    a = n.items,
    o = n.emptyDesc;
    return a  ! ==   t.items  ||  o  ! ==   t.emptyDesc ? {

        items: a,
        emptyDesc: o
    } : null
}
}])
}(c.default.Component)
}
