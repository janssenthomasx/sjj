/**
 * Module: LeftPanelContainer
 * Original ID: 775848
 * Exports: LeftPanelContainer
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LeftPanelContainer = void 0;
var a = o(n(332541)),
i = o(n(797560)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(690294)),
d = n(304883),
p = o(n(166861)),
g = n(538639),
m = n(500992),
h = n(32071);

function f(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? f(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function y(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
n(716803);
var _ = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = y(this, t, [e])).proportionOnChange = function(e) {

            var t = n.state.resolutionRatioSelect,
            o = e.resolutionRatioList.find((function(e) {

                return e.code   == =  t.code
            }))  ||  t;
        n.setState({

            proportionSelect: e,
            resolutionRatioSelect: o
        }),
    n.props.proportionOnChange(e)
},
n.imageCountOnChange = function(e, t) {

    t ? n.props.authorize("count") : n.setState({

        imageCountSelect: e
    })
},
n.moreCreditsClick = function() {

    n.props.authorize("aigc")
},
n.imageReferenceStrengthOnChange = function(e) {

    n.setState({

        imageReferenceStrengthSelect: e
    })
},
n.roomTypeOnChange = function(e) {

    n.setState({

        roomTypeSelect: e
    })
},
n.stylerOnChange = function(e) {

    n.setState({

        stylerSelect: e
    })
},
n.showResolutionRatioWarnModel = function(e) {

    var t = "fp"   == =  HSApp.Config.TENANT ? "plugin_spark_pic_warn_model_ok_buy_coupon" : "plugin_spark_pic_warn_model_ok",
    o = g.Modal.confirm({

        title: (0, h.getString)("plugin_spark_pic_warn_model_title"),
        centered: !0,
        content: "".concat((0, h.getString)("plugin_spark_pic_warn_model_content_1")).concat((0, h.getString)("plugin_spark_pic_warn_model_content_2")),
        okText: (0, h.getString)(t),
        cancelText: (0, h.getString)("plugin_spark_pic_warn_model_cancel"),
        icon: null,
        closable: !0,
        className: "model_container",
        onOk: function(e) {

            e(), o.destroy(), "fp"   == =  HSApp.Config.TENANT  &&  n.props.authorize("aigc")
        }
})
},
n.state = {

    pageInfo: n.props.pageInfo
},
n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "getCustomizedData",
        value: function() {

            var e = this.state;
            return {

                proportionSelect: e.proportionSelect,
                resolutionRatioSelect: e.resolutionRatioSelect,
                imageCountSelect: e.imageCountSelect,
                imageReferenceStrengthSelect: e.imageReferenceStrengthSelect,
                roomTypeSelect: e.roomTypeSelect,
                stylerSelect: e.stylerSelect
            }
    }
}, {

key: "render",
value: function() {

    var e, t, o = this.props.pageInfo,
    a = this.state,
    i = a.proportionSelect,
    r = a.resolutionRatioSelect,
    l = a.imageCountSelect,
    s = a.imageReferenceStrengthSelect,
    c = a.roomTypeSelect,
    u = a.stylerSelect;
    return React.createElement("div", {

        className: "left_panel"
    }, React.createElement("div", {

    className: "icon"
}, React.createElement("img", {

src: n(655219)
})), React.createElement("div", {

className: "content"
}, React.createElement(S, {

proportionList: null  ==  o ? void 0 : o.proportionList,
resolutionRatioAuth: null  ==  o  ||  null   == =  (e = o.optionAuth)  ||  void 0   == =  e ? void 0 : e.resolutionRatio,
proportionSelect: i,
resolutionRatioSelect: r,
proportionOnChange: this.proportionOnChange,
moreCreditsClick: this.moreCreditsClick
}), React.createElement(w, {

imageCountList: null  ==  o ? void 0 : o.imageCountList,
imageCountAuth: null  ==  o  ||  null   == =  (t = o.optionAuth)  ||  void 0   == =  t ? void 0 : t.imageCount,
imageCountSelect: l,
imageCountOnChange: this.imageCountOnChange
}), React.createElement(C, {

imageReferenceStrength: s,
onChange: this.imageReferenceStrengthOnChange
}), React.createElement(k, {

roomTypeList: null  ==  o ? void 0 : o.roomTypeList,
roomTypeSelect: c,
stylerSelect: u,
onChange: this.roomTypeOnChange,
styleDisableRoomList: null  ==  o ? void 0 : o.styleDisableRoomList
}), React.createElement(x, {

stylerList: null  ==  o ? void 0 : o.stylerList,
stylerSelect: u,
roomTypeSelect: c,
onChange: this.stylerOnChange,
styleDisableRoomList: null  ==  o ? void 0 : o.styleDisableRoomList
})))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, n) {

    var o, a, i, r, l, s, c = e.pageInfo;
    if (!c  ||  c   == =  n.pageInfo) return null;
    var u = null   == =  (o = c.proportionList)  ||  void 0   == =  o ? void 0 : o[0];
    return v({

        pageInfo: c
    }, e.keepSelect ? t.updateSelectedData(c, n) : {

    proportionSelect: null   == =  (a = c.proportionList)  ||  void 0   == =  a ? void 0 : a[0],
    resolutionRatioSelect: null  ==  u  ||  null   == =  (i = u.resolutionRatioList)  ||  void 0   == =  i ? void 0 : i[0],
    imageCountSelect: null  ==  c  ||  null   == =  (r = c.imageCountList)  ||  void 0   == =  r ? void 0 : r[0],
    imageReferenceStrengthSelect: null  ==  c ? void 0 : c.imageReferenceStrength,
    roomTypeSelect: null  ==  c  ||  null   == =  (l = c.roomTypeList)  ||  void 0   == =  l ? void 0 : l[0],
    stylerSelect: null  ==  c  ||  null   == =  (s = c.stylerList)  ||  void 0   == =  s ? void 0 : s[0]
})
}
}, {

key: "updateSelectedData",
value: function(e, t) {

    var n = t.proportionSelect,
    o = t.resolutionRatioSelect,
    a = e.proportionList.find((function(e) {

        return e.code   == =  (null  ==  n ? void 0 : n.code)
    })),
i = null  ==  a ? void 0 : a.resolutionRatioList.find((function(e) {

    return e.code   == =  (null  ==  o ? void 0 : o.code)
}));
return {

    proportionSelect: a,
    resolutionRatioSelect: i
}
}
}])
}(d.Component),
S = function(e) {

    var t,
    o,
    a = e.proportionList,
    i = void 0   == =  a ? [] : a,
    r = e.resolutionRatioAuth,
    l = void 0   == =  r ? [] : r,
    s = e.proportionSelect,
    c = void 0   == =  s ? i[0] : s,
    u = e.proportionOnChange,
    d = e.moreCreditsClick,
    g = null  ==  c ? void 0 : c.resolutionRatioList.map((function(e) {

        return v({

            showAuth: !l.includes(e.code)
        }, e)
})),
m = null  ==  g ? void 0 : g[0];
return React.createElement(React.Fragment, null, React.createElement("div", {

    className: "content_item resolution"
}, React.createElement("div", {

className: "title"
}, React.createElement("span", null, (0, h.getString)("plugin_spark_pic_AI_credits"))), React.createElement("div", {

className: "detail"
}, "fp"   == =  HSApp.Config.TENANT ? React.createElement("div", {

className: "credits_item cursor_on_hover",
onClick: d
}, React.createElement("span", {

className: "text"
}, ResourceManager.getString("plugin_spark_pic_credits_left").replace("{
num
}", null  ! ==   (t = null  ==  m ? void 0 : m.privilegeCount)  &&  void 0  ! ==   t ? t : 0)), React.createElement("span", {

className: "text"
}, ResourceManager.getString("plugin_spark_pic_warn_model_ok_buy_coupon"), " →")) : React.createElement("div", {

className: "credits_item"
}, React.createElement("span", {

className: "text"
}, ResourceManager.getString("plugin_spark_pic_credits_left").replace("{
num
}", null  ! ==   (o = null  ==  m ? void 0 : m.privilegeCount)  &&  void 0  ! ==   o ? o : 0)), React.createElement("img", {

style: {

    width: 46,
    height: 16
},
src: n(14971)
})))), React.createElement("div", {

className: "content_item proportion"
}, React.createElement("div", {

className: "title"
}, React.createElement("span", null, (0, h.getString)("plugin_spark_pic_proportion"))), React.createElement("div", {

className: "detail"
}, i.map((function(e) {

var t = e.proportionWidth,
n = e.proportionHeight,
o = e.code;
return React.createElement(P, {

    customClass: (0, p.default)("proportion_item", {

        label_item_selected: o   == =  c.code
    }),
label: "".concat(t, ":").concat(n),
itemClick: function() {

    return u(e)
}
})
})))))
},
w = function(e) {

    var t = e.imageCountList,
    o = void 0   == =  t ? [] : t,
    a = e.imageCountAuth,
    i = void 0   == =  a ? [] : a,
    r = e.imageCountSelect,
    l = e.imageCountOnChange,
    s = o.map((function(e) {

        return {

            count: e,
            showAuth: !i.includes(e)
        }
})),
c = React.createElement("div", {

    className: "popover_content"
}, (0, h.getString)("plugin_spark_pic_design_numbers_popover"));
return React.createElement("div", {

    className: "content_item image_reference_strength"
}, React.createElement("div", {

className: "title"
}, React.createElement("span", null, (0, h.getString)("plugin_spark_pic_image_count")), React.createElement(g.Popover, {

content: c,
arrowPointAtCenter: !0,
trigger: "hover",
placement: "topLeft",
arrow: {

    pointAtCenter: !0
},
overlayClassName: "spark-pic-popover-overwrap-dark"
}, React.createElement(m.IconfontView, {

showType: "hs_shuxingmianban_jieshibai",
customStyle: {

    fontSize: "16px"
}
}))), React.createElement("div", {

className: "detail"
}, s.map((function(e) {

var t = e.count,
o = e.showAuth;
return React.createElement("div", {

    className: "image_count"
}, React.createElement(P, {

customClass: (0, p.default)({

    image_count_item_selected: t   == =  r
}),
label: t,
itemClick: function() {

    return l(t, o)
}
}), o  &&  React.createElement("img", {

className: "benefit_img",
src: n(774898)
}))
}))))
},
C = function(e) {

    var t = e.imageReferenceStrength,
    n = void 0   == =  t ? 20 : t,
    o = e.onChange,
    a = React.createElement("div", {

        className: "popover_content"
    }, (0, h.getString)("plugin_spark_pic_image_strength_popover")),
i = {

    0: {

        style: {

            color: "rgba(255, 255, 255, 0.46)"
        },
    label: (0, h.getString)("plugin_spark_pic_image_strength_low")
},
50: {

    style: {

        color: "rgba(255, 255, 255, 0.46)"
    },
label: (0, h.getString)("plugin_spark_pic_image_strength_middle")
},
100: {

    style: {

        color: "rgba(255, 255, 255, 0.46)"
    },
label: (0, h.getString)("plugin_spark_pic_image_strength_high")
}
};
return React.createElement("div", {

    className: "content_item image_reference_strength"
}, React.createElement("div", {

className: "title"
}, React.createElement("span", null, (0, h.getString)("plugin_spark_pic_image_strength")), React.createElement(g.Popover, {

content: a,
arrowPointAtCenter: !0,
trigger: "hover",
placement: "topLeft",
arrow: {

    pointAtCenter: !0
},
overlayClassName: "spark-pic-popover-overwrap-dark"
}, React.createElement(m.IconfontView, {

showType: "hs_shuxingmianban_jieshibai",
customStyle: {

    fontSize: "16px"
}
}))), React.createElement("div", {

className: "detail slider-outer"
}, React.createElement(g.Slider, {

marks: i,
step: 1,
value: n,
min: 0,
max: 100,
onChange: o
})))
},
k = function(e) {

    var t = e.roomTypeList,
    n = void 0   == =  t ? [] : t,
    o = e.roomTypeSelect,
    a = e.onChange,
    i = e.stylerSelect,
    r = e.styleDisableRoomList,
    l = void 0   == =  r ? [] : r;
    return React.createElement("div", {

        className: "content_item"
    }, React.createElement("div", {

    className: "title"
}, React.createElement("span", null, (0, h.getString)("plugin_spark_pic_room_type"))), React.createElement("div", {

className: "detail"
}, n.map((function(e) {

var t = e.code,
n = e.name,
r = (l[i.code]  ||  []).includes(t);
return React.createElement(P, {

    customClass: (0, p.default)("proportion_item", {

        label_item_selected: !r  &&  o.code   == =  t,
        label_item_disable: r
    }),
isShowTip: !0,
label: n,
itemClick: function() {

    return a(e)
}
})
}))))
},
x = function(e) {

    var t = e.stylerList,
    n = void 0   == =  t ? [] : t,
    o = e.stylerSelect,
    a = e.onChange,
    i = e.roomTypeSelect,
    r = e.styleDisableRoomList,
    l = void 0   == =  r ? [] : r;
    return React.createElement("div", {

        className: "content_item styler"
    }, React.createElement("div", {

    className: "title"
}, React.createElement("span", null, (0, h.getString)("plugin_spark_pic_styler"))), React.createElement("div", {

className: "detail"
}, n.map((function(e) {

var t = e.name,
n = e.imageUrl,
r = e.code,
s = e.tagValue,
c = (l[r]  ||  []).includes(i.code);
return React.createElement(E, {

    customClass: (0, p.default)({

        image_item_selected: !c  &&  o.code   == =  e.code,
        image_item_disable: c
    }),
tagValue: s,
label: t,
imageUrl: n,
itemClick: function() {

    return a(e)
}
})
}))))
},
P = function(e) {

    var t = e.label,
    n = e.customClass,
    o = e.itemClick;
    return React.createElement("div", {

        className: "label_item ".concat(n),
        onClick: o
    }, React.createElement(m.SmartText, null, t))
},
E = function(e) {

    var t = e.label,
    n = e.imageUrl,
    o = e.customClass,
    a = e.itemClick,
    i = e.tagValue;
    return React.createElement(React.Fragment, null, React.createElement("div", {

        className: "image_item ".concat(o),
        onClick: a
    }, i  &&  React.createElement("div", {

    className: "tag_type"
}, i), React.createElement("img", {

src: n
}), React.createElement("span", {

className: "image_name"
}, React.createElement(m.SmartText, null, t))))
};
t.LeftPanelContainer = (0, d.forwardRef)((function(e, t) {

    var n = (0, d.useRef)(null);
    return (0, d.useImperativeHandle)(t, (function() {

        return {

            getCustomizedData: function() {

                return n.current.getCustomizedData()
            },
        showWarnModel: function(e) {

            n.current.showResolutionRatioWarnModel(e)
        },
    setSelectedRoomType: function(e) {

        n.current.roomTypeOnChange(e)
    }
}
}), []), React.createElement(_, (0, a.default)({
}, e, {

ref: n
}))
}))
}
