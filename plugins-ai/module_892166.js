/**
 * Module: module_892166
 * Original ID: 892166
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = (0, a(n(186503)).default)({

    getInitialState: function() {

        var e = this.props.data;
        return {

            items: e.items,
            selectKeys: e.selectKeys,
            selectChange: e.selectChange,
            name: e.name
        }
},
UNSAFE_componentWillReceiveProps: function(e) {

    var t = e.data,
    n = t.items,
    a = t.selectChange,
    o = t.name;
    this.setState({

        items: n,
        selectChange: a,
        name: o
    })
},
_onItemSelect: function(e) {

    var t = [],
    n = !1;
    this.state.selectKeys.forEach((function(a) {

        a  !=  e ? t.push(a) : n = !0
    })), n  ||  t.push(e), this.setState({

    selectKeys: t
}, (function() {

this.state.selectChange  &&  this.state.selectChange(this.state.name, t)
}))
},
render: function() {

    var e = this,
    t = [];
    return this.state.items  &&  this.state.items.forEach((function(n) {

        var a, o = !1;
        e.state.selectKeys.forEach((function(e) {

            e  ==  n.id  &&  (o = !0)
        })), a = o ? React.createElement("li", {

        className: "multiChoiceItemLi itemSelected"
    }, React.createElement("span", null, n.name), React.createElement("span", {

    className: "itemSelectBtn",
    onClick: e._onItemSelect.bind(null, n.id)
}, "X")) : React.createElement("li", {

className: "multiChoiceItemLi",
onClick: e._onItemSelect.bind(null, n.id)
}, React.createElement("span", null, n.name)), t.push(a)
})), React.createElement("ul", {

className: "multiChoiceItem " + this.state.name
}, t)
}
});
t.default = o
}
