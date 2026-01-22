/**
 * Module: DropdownCard
 * Original ID: 662471
 * Exports: DropdownCard
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DropdownCard = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(500992),
u = n(678797),
d = i(n(526209));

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
n(111127);
var h = t.DropdownCard = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        n = p(this, t, [e]);
        var i = e.data,
        o = i.selectedItem,
        r = i.subCheckbox,
        l = void 0  ! ==   r  &&  r.checked;
        return n.state = {

            selectedItem: o,
            checked: l
        },
    n.onChange = n.onChange.bind(n),
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.setState({

                selectedItem: e.data.selectedItem,
                checked: void 0  ! ==   e.data.subCheckbox  &&  e.data.subCheckbox.checked
            })
    }
}, {

key: "onListItemSelect",
value: function(e) {

    var t = {

        selectedItem: this.props.data.children[e],
        index: e
    };
this.setState({

    selectedItem: t.selectedItem
}), this.props.data  &&  this.props.data.onClick  &&  this.props.data.onClick(t)
}
}, {

key: "onChange",
value: function(e) {

    var t = this;
    this.setState({

        checked: e
    }, (function() {

    t.props.data.subCheckbox  &&  t.props.data.subCheckbox.onCheck  &&  t.props.data.subCheckbox.onCheck(e)
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.data,
    i = t.theme,
    a = n.className,
    o = n.menuClassName,
    r = n.title,
    l = n.subTitle,
    s = n.children,
    d = n.displayChildren,
    p = n.subCheckbox,
    g = this.state,
    h = g.selectedItem,
    f = g.checked,
    m = "setting-window-dropdown-card-wrapper ";
    a  &&  (m  +=  a);
    var v = [],
    y = s.length,
    A = s,
    C = h;
    if (d  &&  d.length > 0) {

        A = d;
        var S = s.findIndex((function(e) {

            return e   == =  h
        }));
    C = A[S]
}
for (var w = function(t) {

    v.push(React.createElement(c.MenuItem, {

        key: t,
        className: C   == =  A[t] ? "dropdown-card-item-selected" : "",
        onClick: function() {

            return e.onListItemSelect(t)
        }
}, A[t]))
}, _ = 0; _ < y; _++) w(_);
var M = "dropdown-card-dropdown-list-" + i;
return o  &&  (M  +=  " " + o), React.createElement("div", {

    className: m
}, React.createElement("div", {

className: "dropdown-card-left-part"
}, React.createElement("div", {

className: "dropdown-card-title"
}, r), l  &&  React.createElement("div", {

className: "dropdown-card-sub-title"
}, l), p  &&  React.createElement(c.CheckBox, {

checked: f,
onChange: this.onChange
}, p.txt)), React.createElement("div", {

className: "dropdown-card-right-part"
}, React.createElement("div", {

className: "dropdown-card-dropdown-item"
}, React.createElement(c.Menu, {

subItems: v,
trigger: "click",
placement: "bottomRight",
popupClassName: "dropdown-card-dropdown-list " + M
}, React.createElement("div", {

className: "dropdown-card-dropdown-button"
}, C, React.createElement(u.Icons, {

type: "hs_xiao_danjiantou_xia",
className: "dropdown-card-dropdown-icon"
}))))))
}
}])
}(React.Component);
h.propTypes = {

    data: d.default.object
},
h.defaultProps = {

    data: {

        title: "欢迎窗口",
        subTitle: "设置邮件提醒可在渲染完成以后通知您",
        className: "",
        menuClassName: "",
        children: ["m",
            "cm",
            "mm"],
        selectedItem: "m",
        onClick: function() {
        },
    subCheckbox: {

        txt: "四舍五入",
        checked: !1,
        onChange: function() {
        }
}
}
}
}
