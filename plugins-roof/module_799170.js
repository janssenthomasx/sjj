/**
 * Module: module_799170
 * Original ID: 799170
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(304883)),
c = n(500992),
d = n(678797);
n(559409);
var p = n(635589);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var h = "hs_shuxingmianban_qishicenter";
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = f(this, t, [e])).state = {

            selectBlock: n.getSelectBlock(e.data.alignType),
            defaultSelectBlock: n.getSelectBlock(e.data.alignType),
            defaultNinepathDisable: e.data.defaultNinepathDisable  ||  [
                [!1,
                    !1,
                    !1],
                [!1,
                    !1,
                    !1],
                [!1,
                    !1,
                    !1]
            ]
    },
n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            if (e.data.alignType) {

                var t = this.getSelectBlock(e.data.alignType);
                t  ! ==   this.state.defaultSelectBlock  &&  this.setState({

                    defaultSelectBlock: t
                })
        }
}
}, {

key: "onclick",
value: function(e) {

    var t = this.props.data.onValueChanged,
    n = this.getSelectBlock(e);
    this.setState({

        defaultSelectBlock: n
    }), t  &&  t(e)
}
}, {

key: "getHintByAlignType",
value: function(e, t) {

    if (e) return void 0  ! ==   t  &&  ""  ! ==   t  ||  (t = p.HSConstants.Position.TopLeft), e[t]
}
}, {

key: "getSelectBlock",
value: function(e) {

    var t = [0, 0];
    switch (e) {

        case p.HSConstants.Position.TopLeft:
        t = [0, 0];
        break;
        case p.HSConstants.Position.TopCenter:
        t = [0, 1];
        break;
        case p.HSConstants.Position.TopRight:
        t = [0, 2];
        break;
        case p.HSConstants.Position.LeftMiddle:
        t = [1, 0];
        break;
        case p.HSConstants.Position.CenterMiddle:
        t = [1, 1];
        break;
        case p.HSConstants.Position.RightMiddle:
        t = [1, 2];
        break;
        case p.HSConstants.Position.BottomLeft:
        t = [2, 0];
        break;
        case p.HSConstants.Position.BottomCenter:
        t = [2, 1];
        break;
        case p.HSConstants.Position.BottomRight:
        t = [2, 2];
        break;
        default:
        t = [10, 10]
    }
return t
}
}, {

key: "getImgArr",
value: function(e) {

    for (var t = [
        ["hs_shuxingmianban_qishizuoshang", "hs_shuxingmianban_qishishang", "hs_shuxingmianban_qishiyoushang"],
        ["hs_shuxingmianban_qishizuo", h, "hs_shuxingmianban_qishiyou"],
        ["hs_shuxingmianban_qishizuoxia", "hs_shuxingmianban_qishixia", "hs_shuxingmianban_qishiyouxia"]
    ], n = [], a = 0; a < 3; a++) n[a] = ["", "", ""];
for (var r = -1; r < 2; r++)
for (var o = -1; o < 2; o++) e[0] + r  >=  0  &&  e[0] + r  <=  2  &&  e[1] + o  >=  0  &&  e[1] + o  <=  2  &&  (n[e[0] + r][e[1] + o] = t[r + 1][o + 1]);
return n
}
}, {

key: "handleMouseEnter",
value: function(e) {

    var t = this.getSelectBlock(e);
    this.setState({

        selectBlock: t
    })
}
}, {

key: "handleMouseLeave",
value: function() {

    var e = this.state.defaultSelectBlock;
    this.setState({

        selectBlock: e
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.label,
    a = t.popover,
    r = t.gridzone,
    o = t.ninepathdisable,
    i = t.size,
    s = void 0   == =  i ? "small" : i;
    o = o  ||  this.state.defaultNinepathDisable;
    var l = this.state.selectBlock,
    f = this.getImgArr(l),
    g = [
        ["leftTop", "centerTop", "rightTop"],
        ["leftMiddle", "centerMiddle", "rightMiddle"],
        ["leftBottom", "centerBottom", "rightBottom"]
    ],
v = [
    [p.HSConstants.Position.TopLeft, p.HSConstants.Position.TopCenter, p.HSConstants.Position.TopRight],
    [p.HSConstants.Position.LeftMiddle, p.HSConstants.Position.CenterMiddle, p.HSConstants.Position.RightMiddle],
    [p.HSConstants.Position.BottomLeft, p.HSConstants.Position.BottomCenter, p.HSConstants.Position.BottomRight]
],
m = v.map((function(t, n) {

    return t.map((function(t, a) {

        return function(t, n, a) {

            var r = f[n][a]   == =  h ? u.default.createElement("div", {

                className: "center-box"
            }) : u.default.createElement(d.Icons, {

            type: f[n][a]
        });
    return u.default.createElement("div", {

        className: "block ".concat(g[n][a]).concat(o[n][a] ? " disabled" : ""),
        onClick: function() {

            o[n][a]  ||  e.onclick(t)
        },
    onMouseEnter: function() {

        o[n][a]  ||  e.handleMouseEnter(t)
    }
}, u.default.createElement("div", {

className: "".concat(g[n][a], "Inner")
}), !o[n][a]  &&  r)
}(t, n, a)
}))
})),
y = "block-align-container ";
y  +=  "block-align-container__".concat(s);
var S = u.default.createElement("div", {

    className: y
}, u.default.createElement(c.SmartText, {

className: "block-align-label"
}, "".concat(n)), u.default.createElement("div", {

className: "block-align",
onMouseLeave: function() {

    return e.handleMouseLeave()
}
}, m));
if (r) {

    var b = S.props.children[1],
    _ = [];
    b.props.children.forEach((function(e) {

        e.forEach((function(e) {

            if ("tophorizontal"   == =  r) {

                var t = e.props.className;
                "block rightTop"  ! ==   t  &&  "block centerTop"  ! ==   t  &&  "block leftTop"  ! ==   t  ||  (e.props.className = t.replace("Top", "Middle"), _.push(e))
            }
    }))
})), b.props.children = _
}
return a  &&  a instanceof Object ? u.default.createElement(HSApp.UI.Popover.Heavy, {

    placement: a.placement,
    trigger: a.trigger,
    delay: a.delay,
    delayOpen: a.delayOpen,
    delayClose: a.delayClose,
    imageUrl: a.imageUrl,
    videoUrl: a.videoUrl,
    text: a.text,
    showBtn: a.showBtn,
    onBtnClick: a.onBtnClick,
    btnText: a.btnText,
    linkText: a.linkText,
    linkUrl: a.linkUrl
}, S) : S
}
}])
}(u.default.Component)
}
