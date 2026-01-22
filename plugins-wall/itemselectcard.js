/**
 * Module: ItemSelectCard
 * Original ID: 315687
 * Exports: ItemSelectCard
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ItemSelectCard = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(975293),
(t.ItemSelectCard = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t), n = c(this, t, [e]);
        var i = e.data.selectedItem;
        return n.state = {

            selectedItem: i
        }, n
}
return (0, s.default)(t, e), (0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.setState({

                selectedItem: e.data.selectedItem
            })
    }
}, {

key: "onItemSelect",
value: function(e) {

    var t = this;
    this.setState({

        selectedItem: e
    }, (function() {

    t.props.data  &&  t.props.data.onClick  &&  t.props.data.onClick(e)
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.className,
    i = t.title,
    a = t.subTitle,
    o = t.children,
    r = this.state.selectedItem,
    l = "setting-window-item-select-card-wrapper ";
    n  &&  (l  +=  n);
    for (var s = [], c = o.length, u = function(t) {

        var n = "item-select-card-item ";
        r   == =  t  &&  (n  +=  "item-select-card-item-selected");
        var i = o[t],
        a = {
        };
    i.backgroundColor ? a.backgroundColor = i.backgroundColor : i.backgroundImage  &&  (a.backgroundImage = "url(" + i.backgroundImage + ")", a.backgroundSize = "cover"), s.push(React.createElement("ul", {

        className: n
    }, React.createElement("li", {

    className: "item-select-card-item item-select-card-item-li",
    style: a,
    onClick: function() {

        return e.onItemSelect(t)
    }
})))
}, d = 0; d < c; d++) u(d);
return React.createElement("div", {

    className: l
}, React.createElement("div", {

className: "item-select-card-left-part"
}, React.createElement("div", {

className: "item-select-card-title"
}, i), a  &&  React.createElement("div", {

className: "item-select-card-sub-title"
}, a)), React.createElement("div", {

className: "item-select-card-right-part"
}, React.createElement("div", {

className: "item-select-card-items-wrapper"
}, React.createElement("ul", {

className: "item-select-card-items"
}, s))))
}
}])
}(React.Component)).defaultProps = {

data: {

    title: "3D背景图颜色",
    subTitle: "",
    className: "",
    children: ["1",
        "2",
        "3"],
    selectedItem: 0,
    onClick: function() {
    }
}
}
}
