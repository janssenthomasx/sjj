/**
 * Module: module_663435
 * Original ID: 663435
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
s = a(n(690294));
n(346112);
var c = a(n(752284)),
d = a(n(444824)),
u = a(n(765546));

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
var f = HSApp.Util.Core.define("hsw.plugin.customizedmodeling"),
h = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = p(this, t, [e])).onTextChange = function(e, t) {

            e  &&  (t = e.target.value),
            n.setState({

                text: t
            });
        for (var a = [], o = 0; o < t.length; ++o)
        if (" "   == =  t.charAt(o)) a.push(Promise.resolve({

            textString: " "
        }));
    else {

        var i = HSCore.Util.String.toAscii(t.charAt(o)).substr(3);
        i = i.replace(";
        ", ""),
        a.push(ResourceManager.load(HSApp.Config.CHROME_DOWNLOAD_LOCATION + "/font-svg/fonts/" + i + ".json", HSApp.Io.Load.LoadTypeEnum.FontSVGJson))
    }
Promise.all(a).then((function(e) {

    for (var a = 0; a < e.length; ++a) e[a].textString = t[a];
    f.UI.postUIMessage("command.text", "updateText", {

        text: e,
        textFont: n.getCurrentFont()
    }, !0)
}))
},
n.onKeyDown = function(e) {

    switch (e.keyCode) {

        case 13:
        f.UI.postUIMessage("command.text", "updateTextEnd", {
        });
    break;
    case 27:
    f.UI.postUIMessage("command.onKeyPassed", "escape", {
    })
}
},
n.onFocus = function() {
},
n.state = {

    text: e.text,
    textHeight: e.textHeight,
    fontKey: e.fontKey,
    fontWeightKey: e.fontWeightKey,
    isDefaultSettings: e.isDefaultSettings
},
$(".customized-modeling-panel-wrap").css("z-index", 101),
n.fontData = {

    options: [{

            id: 0,
            label: ResourceManager.getString("plugin_customizedmodel_text_puhui")
        },
    {

        id: 1,
        label: ResourceManager.getString("plugin_customizedmodel_text_heiti")
    }],
defaultKey: n.state.fontKey,
onchange: function(e) {

    n.onTextFontClick(e)
},
direction: "column",
customClassName: "customized-modeling-text-font-dropdownlist"
},
n.phFontWeightOptions = [{

        id: 0,
        label: ResourceManager.getString("plugin_customizedmodel_text_changguiti")
    },
{

    id: 1,
    label: ResourceManager.getString("plugin_customizedmodel_text_xiti")
},
{

    id: 2,
    label: ResourceManager.getString("plugin_customizedmodel_text_zhongheiti")
},
{

    id: 3,
    label: ResourceManager.getString("plugin_customizedmodel_text_cuti")
},
{

    id: 4,
    label: ResourceManager.getString("plugin_customizedmodel_text_teheiti")
}],
n.yaheiFontWeightOptions = [{

        id: 0,
        label: ResourceManager.getString("plugin_customizedmodel_text_changguiti")
    }];
var a = n.phFontWeightOptions;
return 1   == =  n.state.fontKey  &&  (a = n.yaheiFontWeightOptions),
n.state.fontWeightData = {

    options: a,
    defaultKey: n.state.fontWeightKey,
    onchange: function(e) {

        n.onTextFontWeightClick(e),
        $(".customized-modeling-panel-wrap").css("z-index", 101)
    },
onClickDropDown: function() {

    $(".customized-modeling-panel-wrap").css("z-index", 200)
},
onHideDropDown: function() {

    $(".customized-modeling-panel-wrap").css("z-index", 101)
},
direction: "column",
customClassName: "customized-modeling-text-fontweight-dropdownlist"
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {
        }
}, {

key: "onTextFontClick",
value: function(e) {

    var t = this;
    e  ! ==   this.state.fontKey  &&  (0   == =  e ? this.setState({

        fontWeightKey: 0,
        fontKey: e,
        fontWeightData: {

            options: this.phFontWeightOptions,
            defaultKey: 0,
            onchange: function(e) {

                t.onTextFontWeightClick(e), $(".customized-modeling-panel-wrap").css("z-index", 101)
            },
        onClickDropDown: function() {

            $(".customized-modeling-panel-wrap").css("z-index", 200)
        },
    onHideDropDown: function() {

        $(".customized-modeling-panel-wrap").css("z-index", 101)
    },
direction: "column",
customClassName: "customized-modeling-text-fontweight-dropdownlist"
}
}) : 1   == =  e  &&  this.setState({

fontWeightKey: 0,
fontKey: e,
fontWeightData: {

    options: this.yaheiFontWeightOptions,
    defaultKey: 0,
    onchange: function(e) {

        t.onTextFontWeightClick(e), $(".customized-modeling-panel-wrap").css("z-index", 101)
    },
onClickDropDown: function() {

    $(".customized-modeling-panel-wrap").css("z-index", 200)
},
onHideDropDown: function() {

    $(".customized-modeling-panel-wrap").css("z-index", 101)
},
direction: "column",
customClassName: "customized-modeling-text-fontweight-dropdownlist"
}
}), this.postTextChangeMessage())
}
}, {

key: "onTextFontWeightClick",
value: function(e) {

    e  ! ==   this.state.fontWeightKey  &&  (this.setState({

        fontWeightKey: e
    }), this.postTextChangeMessage())
}
}, {

key: "postTextChangeMessage",
value: function() {

    this.onTextChange(void 0, this.state.text)
}
}, {

key: "setAsDefault",
value: function() {

    f.UI.postUIMessage("command.text", "restoreAsDefaultSettings", {
    }), this.setState({

    isDefaultSettings: !0
})
}
}, {

key: "getCurrentFont",
value: function() {

    var e = t.textFontMap[this.state.fontKey];
    return t.textWeightMap[e] ? e + "-" + t.textWeightMap[e][this.state.fontWeightKey] : e
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this,
    n = {

        className: "customized-modeling-panel-text-height",
        label: ResourceManager.getString("plugin_wallstyle_height"),
        value: t.state.textHeight,
        delay: !1,
        options: {

            unitType: "mm",
            displayDigits: 0,
            includeUnit: !0,
            readOnly: !1,
            startFromMin: !0,
            tips: "",
            rules: {

                range: {

                    min: .01,
                    minInput: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                    max: .4,
                    maxInput: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                },
            positiveOnly: !0
        }
},
onValueChangeStart: function() {
},
onValueChange: function(e) {

    f.UI.postUIMessage("command.text", "setTextThickness", {

        thickness: 100 * e.detail.value,
        doCommit: !1
    })
},
onValueChangeEnd: function(t) {

    f.UI.postUIMessage("command.text", "setTextThickness", {

        thickness: 100 * t.detail.value,
        doCommit: !0
    }), e.setState({

    isDefaultSettings: !1
})
}
},
a = {

    className: "customized-modeling-panel-text-set-default",
    text: ResourceManager.getString("plugin_customizedmodel_text_set_default"),
    disabled: !1,
    /*!!self.state.isDefaultSettings, */
    onclick: function() {

        t.setAsDefault()
    }
};
return React.createElement("div", {

    className: "customized-modeling-panel-wrap"
}, React.createElement("div", {

className: "customized-modeling-panel-title"
}, ResourceManager.getString("plugin_customizedmodel_text_title")), React.createElement(u.default, {

data: a
}), React.createElement("input", {

className: "customized-modeling-panel-text-input",
onFocus: this.onFocus,
value: this.state.text,
onChange: this.onTextChange,
onKeyDown: this.onKeyDown
}), React.createElement(c.default, {

id: "customized-modeling-panel-text-font",
data: this.fontData
}), React.createElement(c.default, {

id: "customized-modeling-panel-text-fontweight",
data: this.state.fontWeightData
}), React.createElement("div", null, React.createElement(d.default, {

data: n
})))
}
}])
}(React.Component);
h.textFontMap = {

    0: "ph",
    1: "yah"
},
h.textFontConvertMap = {

    ph: 0,
    yah: 1
},
h.textWeightMap = {

    ph: {

        0: "r",
        1: "l",
        2: "m",
        3: "b",
        4: "h"
    }
},
h.textWeightConvertMap = {

    ph: {

        r: 0,
        l: 1,
        m: 2,
        b: 3,
        h: 4
    }
};
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "create",
        value: function(t) {

            var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : .1,
            a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "ph-r",
            o = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
            t = t  ||  ResourceManager.getString("plugin_customizedmodel_text_input");
            var i = document.getElementById("ui-container");
            if (i  &&  !document.getElementById("customized-modeling-text-preview-panel")) {

                var r = document.createElement("div");
                r.setAttribute("id", "customized-modeling-text-preview-panel"), r.className = "customized-modeling-text-preview-panel", i.appendChild(r);
                var l = 0,
                s = 0;
                if (a) {

                    var c = a.split("-");
                    c.length > 0  &&  (l = h.textFontConvertMap[c[0]], c.length > 1  &&  (s = h.textWeightConvertMap[c[0]][c[1]]))
                }
            e.instance = ReactDOM.render(React.createElement(h, {

                text: t,
                textHeight: n,
                fontKey: l,
                fontWeightKey: s,
                isDefaultSettings: o
            }), r)
    }
}
}, {

key: "updateState",
value: function(t) {

    e.instance  &&  e.instance.setState(t)
}
}, {

key: "postTextChangeMessage",
value: function() {

    e.instance  &&  e.instance.postTextChangeMessage()
}
}, {

key: "focusTextInput",
value: function(t) {

    e.instance  &&  ($(".customized-modeling-panel-text-input").focus(), t  &&  $(".customized-modeling-panel-text-input").select())
}
}, {

key: "destroy",
value: function() {

    var t = document.getElementById("customized-modeling-text-preview-panel");
    t  &&  (f.UI.postUIMessage("command.text", "updateTextEnd", {
    }), ReactDOM.unmountComponentAtNode(t), t.parentNode.removeChild(t), e.instance = void 0)
}
}])
}()
}
