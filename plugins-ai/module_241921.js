/**
 * Module: module_241921
 * Original ID: 241921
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
u = a(n(276033));

function p(e, t, n) {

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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e])).selectedText = void 0,
        n.customefield = void 0,
        n.dropdownmenu = void 0,
        n.buttoncom = void 0,
        n.CurrentItem = void 0,
        n.state = {

            iscustome: !1,
            disabled: !1
        },
    n.selectedText = c.default.createRef(),
    n.customefield = c.default.createRef(),
    n.dropdownmenu = c.default.createRef(),
    n.buttoncom = c.default.createRef(),
    n.onItemClicked = n.onItemClicked.bind(n),
    n.getCurrentItem = n.getCurrentItem.bind(n),
    n.setDefaultValue = n.setDefaultValue.bind(n),
    n.disabled = n.disabled.bind(n),
    n.enabled = n.enabled.bind(n),
    n.domNode = n.domNode.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            $(this.domNode()).perfectScrollbar({

                suppressScrollX: !0
            })
    }
}, {

key: "componentDidUpdate",
value: function() {

    $(this.domNode()).perfectScrollbar("update")
}
}, {

key: "componentWillUnmount",
value: function() {

    $(this.domNode()).perfectScrollbar("destroy")
}
}, {

key: "onItemClicked",
value: function(e, t) {

    var n = t.name,
    a = this.props.onchanged;
    return a  &&  a(e, t), "custome"   == =  t.id ? this.setState({

        iscustome: !0
    }) : $(this.selectedText.current).html(n), "style"   == =  e  &&  this.selectedText.current  &&  this.selectedText.current.classList.add("dark-color"), this.CurrentItem = t, !1
}
}, {

key: "getCurrentItem",
value: function() {

    return this.customefield.current ? this.customefield.current.value : this.CurrentItem
}
}, {

key: "setDefaultValue",
value: function(e) {

    if (e) {

        var t = u.default.findDOMNode(this.selectedText.current);
        "string"  ==  typeof e ? (t.innerHTML = e, t.title = e, this.CurrentItem = {
        }) : (t.innerHTML = e.name  ||  "", t.title = e.name  ||  "", this.CurrentItem = e)
}
}
}, {

key: "disabled",
value: function() {

    this.setState({

        disabled: !0
    })
}
}, {

key: "enabled",
value: function() {

    this.setState({

        disabled: !1
    })
}
}, {

key: "domNode",
value: function() {

    return u.default.findDOMNode(this.dropdownmenu.current)
}
}, {

key: "render",
value: function() {

    var e = this.props.items  ||  [],
    t = this.props.name,
    n = this.props.title,
    a = this.props.selectedindex,
    o = this.props.classname,
    i = this.props.placeholder  ||  "";
    e.length > a  &&  (e[a].name  &&  (n = e[a].name), this.CurrentItem = e[a]);
    var r, l = "";
    this.state.iscustome  &&  (r = c.default.createElement("input", {

        disabled: this.state.disabled,
        className: "form-control",
        type: "text",
        ref: this.customefield,
        placeholder: i
    }), l = " hidden");
var s = [],
u = this,
p = 0;
return e.forEach((function(e) {

    var n;
    p  +=  1, e.id  ||  (n = c.default.createElement("li", {

        key: e.code + p,
        onClick: u.onItemClicked.bind(null, t, e),
        role: "presentation"
    }, c.default.createElement("a", {

    key: e.code + e.name,
    role: "menuitem"
}, e.name))), e.id  &&  e.name  &&  (n = c.default.createElement("li", {

key: e.id + e.name + p,
onClick: u.onItemClicked.bind(null, t, e),
role: "presentation"
}, c.default.createElement("a", {

key: e.id + e.name,
role: "menuitem"
}, e.name))), n  &&  s.push(n)
})), c.default.createElement("div", {

className: "dropdown positionfields " + o
}, r, c.default.createElement("button", {

disabled: this.state.disabled,
className: "btn btn-default dropdown-toggle" + l,
type: "button",
ref: this.buttoncom,
"data-toggle": "dropdown"
}, c.default.createElement("span", {

ref: this.selectedText,
className: "currentitem",
title: n
}, n), c.default.createElement("span", {

className: "caret"
})), c.default.createElement("ul", {

className: "dropdown-menu" + l,
ref: this.dropdownmenu,
role: "menu",
"aria-labelledby": "menu1"
}, s))
}
}])
}(c.default.Component)
}
