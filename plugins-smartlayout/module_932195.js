/**
 * Module: module_932195
 * Original ID: 932195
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
c = o(n(526209));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(750468);
var p = t.default = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        n = u(this, t, [e]);
        var o,
        i,
        r,
        l = e.data;
        return n.timer = void 0,
        l.options.forEach((function(e) {

            e.id   == =  l.defaultKey  &&  (r = e.id, i = e.id, o = e.label)
        })),
    n.state = {

        hoverItemId: r,
        selectItemId: i,
        selectItemLabel: o,
        hideList: !0
    },
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onClickListItem",
        value: function(e, t) {

            this.setState({

                hoverItemId: e,
                selectItemId: e,
                selectItemLabel: t,
                hideList: !0
            }, this.props.data.onchange(e))
    }
}, {

key: "onEnterListItem",
value: function(e) {

    this.setState({

        hoverItemId: e
    })
}
}, {

key: "onHidePopup",
value: function() {

    var e = this;
    this.timer = setTimeout((function() {

        e.setState({

            hoverItemId: e.props.data.defaultKey,
            hideList: !0
        })
}), 100)
}
}, {

key: "onShowPopup",
value: function() {

    this.timer  &&  clearTimeout(this.timer);
    var e = this.state.selectItemId;
    this.setState({

        hoverItemId: e,
        hideList: !1
    })
}
}, {

key: "clearPopupTimeout",
value: function() {

    this.timer  &&  clearTimeout(this.timer)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = this.state,
    o = n.hideList,
    a = n.hoverItemId,
    i = n.selectItemLabel,
    r = "dropdown-list-part ";
    o  &&  (r  +=  "hide");
    var l = [];
    return t.options.forEach((function(t) {

        var n = "dropdown-list-li ";
        t.id   == =  a  &&  (n  +=  "dropdown-list-hover-item "), l.push(React.createElement("li", {

            className: n,
            role: "menuitem",
            onMouseEnter: function() {

                return e.onEnterListItem(t.id)
            },
        onClick: function() {

            return e.onClickListItem(t.id, t.label)
        }
}, t.label))
})), React.createElement("div", {

className: "pure-text-dropdown-wrapper"
}, React.createElement("div", {

className: "dropdown-content"
}, React.createElement("div", {

className: "dropdown-main-part",
onMouseEnter: function() {

    return e.onShowPopup()
},
onMouseLeave: function() {

    e.onHidePopup()
}
}, React.createElement("div", {

className: "dropdown-main-label"
}, i), React.createElement("div", {

className: "dropdown-main-triangle"
})), React.createElement("ul", {

className: r,
onMouseEnter: function() {

    return e.clearPopupTimeout()
},
onMouseLeave: function() {

    return e.onHidePopup()
}
}, l)))
}
}])
}(React.Component);
p.propTypes = {

    data: c.default.object
},
p.defaultProps = {

    data: {

        option: [{

                id: "1",
                label: "one"
            },
        {

            id: "2",
            label: "two"
        },
    {

        id: "3",
        label: "three"
    }],
defaultKey: "1",
tooltip: "",
onChange: function() {
}
}
}
}
