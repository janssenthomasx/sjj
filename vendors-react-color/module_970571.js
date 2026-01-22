/**
 * Module: module_970571
 * Original ID: 970571
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(929216)),
o = r(n(447006)),
i = r(n(556071)),
l = r(n(664245)),
u = r(n(304883)),
c = r(n(809287)),
s = function(e) {

    (0, i.default)(n, e);
    var t = (0, l.default)(n);

    function n() {

        var e;
        (0, a.default)(this, n);
        for (var r = arguments.length, o = new Array(r), i = 0; i < r; i++) o[i] = arguments[i];
        return (e = t.call.apply(t, [this].concat(o))).state = {

            goInputText: ""
        },
    e.buildOptionText = function(t) {

        return "".concat(t, " ").concat(e.props.locale.items_per_page)
    },
e.changeSize = function(t) {

    e.props.changeSize(Number(t))
},
e.handleChange = function(t) {

    e.setState({

        goInputText: t.target.value
    })
},
e.handleBlur = function(t) {

    var n = e.props,
    r = n.goButton,
    a = n.quickGo,
    o = n.rootPrefixCls,
    i = e.state.goInputText;
    r  ||  ""   == =  i  ||  (e.setState({

        goInputText: ""
    }), t.relatedTarget  &&  (t.relatedTarget.className.indexOf("".concat(o, "-item-link"))  >=  0  ||  t.relatedTarget.className.indexOf("".concat(o, "-item"))  >=  0)  ||  a(e.getValidValue()))
},
e.go = function(t) {

    ""  ! ==   e.state.goInputText  &&  (t.keyCode  ! ==   c.default.ENTER  &&  "click"  ! ==   t.type  ||  (e.setState({

        goInputText: ""
    }), e.props.quickGo(e.getValidValue())))
},
e
}
return (0, o.default)(n, [{

        key: "getValidValue",
        value: function() {

            var e = this.state.goInputText;
            return !e  ||  isNaN(e) ? void 0 : Number(e)
        }
}, {

key: "getPageSizeOptions",
value: function() {

    var e = this.props,
    t = e.pageSize,
    n = e.pageSizeOptions;
    return n.some((function(e) {

        return e.toString()   == =  t.toString()
    })) ? n : n.concat([t.toString()]).sort((function(e, t) {

    return (isNaN(Number(e)) ? 0 : Number(e)) - (isNaN(Number(t)) ? 0 : Number(t))
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.pageSize,
    r = t.locale,
    a = t.rootPrefixCls,
    o = t.changeSize,
    i = t.quickGo,
    l = t.goButton,
    c = t.selectComponentClass,
    s = t.buildOptionText,
    f = t.selectPrefixCls,
    d = t.disabled,
    p = this.state.goInputText,
    v = "".concat(a, "-options"),
    h = c,
    y = null,
    m = null,
    g = null;
    if (!o  &&  !i) return null;
    var b = this.getPageSizeOptions();
    if (o  &&  h) {

        var w = b.map((function(t, n) {

            return u.default.createElement(h.Option, {

                key: n,
                value: t.toString()
            }, (s  ||  e.buildOptionText)(t))
    }));
y = u.default.createElement(h, {

    disabled: d,
    prefixCls: f,
    showSearch: !1,
    className: "".concat(v, "-size-changer"),
    optionLabelProp: "children",
    dropdownMatchSelectWidth: !1,
    value: (n  ||  b[0]).toString(),
    onChange: this.changeSize,
    getPopupContainer: function(e) {

        return e.parentNode
    },
"aria-label": r.page_size,
defaultOpen: !1
}, w)
}
return i  &&  (l  &&  (g = "boolean"  ==  typeof l ? u.default.createElement("button", {

    type: "button",
    onClick: this.go,
    onKeyUp: this.go,
    disabled: d,
    className: "".concat(v, "-quick-jumper-button")
}, r.jump_to_confirm) : u.default.createElement("span", {

onClick: this.go,
onKeyUp: this.go
}, l)), m = u.default.createElement("div", {

className: "".concat(v, "-quick-jumper")
}, r.jump_to, u.default.createElement("input", {

disabled: d,
type: "text",
value: p,
onChange: this.handleChange,
onKeyUp: this.go,
onBlur: this.handleBlur,
"aria-label": r.page
}), r.page, g)), u.default.createElement("li", {

className: "".concat(v)
}, y, m)
}
}]),
n
}(u.default.Component);
s.defaultProps = {

    pageSizeOptions: ["10",
        "20",
        "50",
        "100"]
};
t.default = s
}
