/**
 * Module: module_277017
 * Original ID: 277017
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(370670)),
u = i(n(752284)),
d = i(n(839776)),
p = i(n(116870)),
g = i(n(578130)),
h = i(n(655726)),
f = i(n(735758)),
m = i(n(236942));
n(792970);
var v = i(n(304883));

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, A() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function A() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (A = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = y(this, t, [e])).state = {

            down: !1
        },
    n.clickDown = n.clickDown.bind(n),
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = document.querySelector(".wallcontainer"),
            t = HSApp.App.getApp().layoutMgr;
            t.register("CreateWallBar", e), t.addConstrain("CatalogLib", "CreateWallBar", (function(t) {

                e.style.left = t.isShow ? "".concat(76 + t.width, "px") : "76px"
            }))
    }
}, {

key: "componentWillUnmount",
value: function() {

    HSApp.App.getApp().layoutMgr.unregister("CreateWallBar")
}
}, {

key: "clickDown",
value: function() {

    this.setState({

        down: !this.state.down
    })
}
}, {

key: "render",
value: function() {

    var e = this.props.menu,
    t = this.state.down,
    n = e.status;
    "unchecked"  ==  n  &&  (n = !1);
    var i = [];
    e.items  &&  e.items.forEach((function(e) {

        switch (e.type) {

            case PropertyBarControlTypeEnum.dropDownEditList:
            i.push(v.default.createElement(c.default, {

                id: e.id,
                data: e.data
            }));
        break;
        case PropertyBarControlTypeEnum.dropDownList:
        i.push(v.default.createElement(u.default, {

            id: e.id,
            data: e.data
        }));
    break;
    case PropertyBarControlTypeEnum.toggleBtn:
    e.data.positionClass  ||  (e.data.positionClass = ""), i.push(v.default.createElement(p.default, {

        id: e.id,
        data: e.data,
        checkedChildren: ResourceManager.getString("button_toggle_on"),
        unCheckedChildren: ResourceManager.getString("button_toggle_off")
    }));
break;
case PropertyBarControlTypeEnum.radioButton:
i.push(v.default.createElement(d.default, {

    data: e.data
}));
break;
case PropertyBarControlTypeEnum.checkbox:
i.push(v.default.createElement(g.default, {

    data: e.data
}));
break;
case PropertyBarControlTypeEnum.helptip:
i.push(v.default.createElement(h.default, {

    isHeavy: !0,
    data: e.data,
    src: e.data.src,
    text: e.data.text,
    placement: e.data.placement,
    className: e.data.className
}));
break;
case PropertyBarControlTypeEnum.vdivider:
i.push(v.default.createElement(f.default, {

    data: e.data
}));
break;
case PropertyBarControlTypeEnum.imgbtn:
i.push(v.default.createElement(m.default, {

    data: e.data
}))
}
}));
e.label;
return e.onclick  &&  v.default.createElement("div", {

    className: "cardlabel",
    onClick: function() {

        return e.onclick(n)
    }
}, v.default.createElement("input", {

className: "cardcheckbox",
type: "checkbox",
defaultChecked: n,
checked: n
}), e.label), v.default.createElement("div", {

className: "card createWall"
}, v.default.createElement("div", {

className: "carditem ".concat(t ? "hide " : "")
}, v.default.createElement("div", {

className: e.className
}, i)))
}
}])
}(v.default.Component)
}
