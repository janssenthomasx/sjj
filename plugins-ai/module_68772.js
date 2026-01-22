/**
 * Module: module_68772
 * Original ID: 68772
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
c = a(n(526209)),
u = n(304883),
p = n(326845),
d = n(390905);
n(375074);
var g = a(n(579224)),
f = n(552169),
m = n(403381),
h = n(678797);

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var C = n(785386),
_ = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        y(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onClickPrevNextButton",
        value: function(e, t, n) {

            var a = n ? 1 : -1;
            this.props.pageButtonHandler(e + a * t)
        }
}, {

key: "onNameChange",
value: function(e, t) {

    (0, f.updateCameraPositionName)(e.get("id"), t)
}
}, {

key: "componentDidMount",
value: function() {

    window.addEventListener("resize", this.props.resizeWindowHandler)
}
}, {

key: "componentWillUnmount",
value: function() {

    window.removeEventListener("resize", this.props.resizeWindowHandler)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.selectedCamera,
    a = t.positions,
    o = t.clickCameraHandler,
    i = t.deleteHandler,
    r = t.startIndex,
    l = t.pageSize,
    s = t.pageButtonHandler,
    c = t.isReadonly,
    u = a.size > 0 ? "hidden" : "",
    p = -1  ==  l ? (0, m.getPageSize)() : l,
    f = r + l,
    y = r,
    v = y + p  >=  a.size ? "hidden" : "",
    _ = y  <=  0 ? "hidden" : "";
    return React.createElement("div", {

        className: d.cameralgList
    }, React.createElement("div", {

    className: "emptydes ".concat(u)
}, React.createElement("img", {

src: C
}), React.createElement("div", {

className: "ctext"
}, ResourceManager.getString("project_empty_camera_position"))), React.createElement(g.default, {

isReadonly: c,
positions: a,
selectedCamera: n,
clickCameraHandler: o,
onNameChange: this.onNameChange,
deleteHandler: i,
startIndex: y,
pageSize: l,
remainIdx: f,
nextpageHandler: s
}), React.createElement("a", {

className: "left list_button ".concat(_),
role: "button",
"data-slide": "prev",
onClick: function() {

    return e.onClickPrevNextButton(y, p, !1)
}
}, React.createElement(h.IconfontView, {

showType: "hs_xiao_shuangjiantou_zuo",
customStyle: {

    color: "#33353B",
    fontSize: "14px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
})), React.createElement("a", {

className: "right list_button ".concat(v),
role: "button",
"data-slide": "next",
onClick: function() {

    return e.onClickPrevNextButton(y, p, !0)
}
}, React.createElement(h.IconfontView, {

showType: "hs_xiao_shuangjiantou_you",
customStyle: {

    color: "#33353B",
    fontSize: "14px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
})))
}
}])
}(u.PureComponent);
_.propTypes = {

    selectedCamera: c.default.number.isRequired,
    positions: c.default.instanceOf(p.List).isRequired,
    clickCameraHandler: c.default.func.isRequired,
    deleteHandler: c.default.func.isRequired,
    resizeWindowHandler: c.default.func.isRequired,
    onClickNextPrevHandler: c.default.func.isRequired,
    pageButtonHandler: c.default.func.isRequired
};
t.default = _
}
