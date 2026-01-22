/**
 * Module: Guide
 * Original ID: 460209
 * Exports: Guide
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Guide = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));
n(667322);
var c = n(873185),
u = i(n(875997)),
d = i(n(520333)),
p = i(n(934065)),
h = i(n(304883)),
f = n(518193),
g = n(271814);

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.Guide = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = m(this, t, [e]))._localStorage = void 0;
        var i = e.stepsTitle,
        a = e.stepOptions,
        r = a.stepNum,
        s = a.stepTip,
        l = a.showNextStepTip,
        c = a.nextStepTipArr,
        u = a.nextStepTipCallBack,
        d = a.hideNextbtn,
        p = void 0  ! ==   d  &&  d,
        h = a.isFinalStep,
        g = void 0  ! ==   h  &&  h;
        return null  !=  s  &&  s.position  &&  (s.position = "function"  ==  typeof s.position ? s.position() : s.position),
        n.state = {

            stepNum: r,
            stepTip: s,
            showStepTip: n.getShowStepTip(e),
            showNextStepTip: l,
            nextStepTipArr: c,
            nextStepTipNum: 1,
            nextStepTipCallBack: u,
            stepsTitle: i,
            stepCount: i.length  ||  5,
            showGuide: !0,
            showGuideToolbarMask: !1,
            showMask: !0,
            showMasks: !1,
            maskZIndex: 91,
            hoverLeft: !1,
            hoverRight: !0,
            hideTwoLevelToolbar: !1,
            hideNextbtn: p,
            isFinalStep: g
        },
    n._localStorage = new f.HSApp.Util.Storage("hsw.plugin.performanceoptimizer"),
    n.resizeStyle = n.resizeStyle.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = document.querySelector(".guidecontainer"),
            t = document.querySelector(".editor3dContainer");
            e.style.display = "none", sessionStorage.viewSwitchTip = !1, sessionStorage.StylerTemplateTips = !1, window.addEventListener("resize", this.resizeStyle), this._localStorage.set("startup_performance_hint", "false"), this._localStorage.set("low_performance_hint", "false"), localStorage.showRenderHint = 1, t.style.zIndex = "1", document.addEventListener("keydown", this.tabClick)
        }
}, {

key: "componentWillUnmount",
value: function() {

    window.removeEventListener("resize", this.resizeStyle)
}
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    e.stepOptions.stepTip  &&  e.stepOptions.stepTip.tip   == =  ResourceManager.getString("plugin_guide_step_1_text")  &&  (this.setState({

        showGuide: !0
    }), sessionStorage.viewSwitchTip = !1, sessionStorage.StylerTemplateTips = !1, this._localStorage.set("startup_performance_hint", "false"), this._localStorage.set("low_performance_hint", "false"), localStorage.showRenderHint = 1, document.querySelector(".editor3dContainer").style.zIndex = "1", document.addEventListener("keydown", this.tabClick));
var t = e.stepOptions.stepTip;
null  !=  t  &&  t.position  &&  (t.position = "function"  ==  typeof t.position ? t.position() : t.position), this.setState({

    showGuide: "boolean"  ==  typeof e.stepOptions.showGuide ? e.stepOptions.showGuide : this.state.showGuide,
    stepNum: e.stepOptions.stepNum ? e.stepOptions.stepNum : this.state.stepNum,
    stepTip: null  !=  t ? t : this.state.stepTip,
    showStepTip: this.getShowStepTip(e),
    showNextStepTip: "boolean"  ==  typeof e.stepOptions.showNextStepTip ? e.stepOptions.showNextStepTip : this.state.showNextStepTip,
    nextStepTipArr: e.stepOptions.nextStepTipArr ? e.stepOptions.nextStepTipArr : [],
    nextStepTipCallBack: e.stepOptions.nextStepTipCallBack ? e.stepOptions.nextStepTipCallBack : this.state.nextStepTipCallBack,
    showMask: "boolean"  ==  typeof e.stepOptions.showMask ? e.stepOptions.showMask : this.state.showMask,
    buildBlocks: e.stepOptions.buildBlocks ? e.stepOptions.buildBlocks : void 0,
    stepCount: e.stepOptions.stepCount ? e.stepOptions.stepCount : this.state.stepCount,
    showMasks: "boolean"  ==  typeof e.stepOptions.showMasks ? e.stepOptions.showMasks : this.state.showMasks,
    showGuideToolbarMask: "boolean"  ==  typeof e.stepOptions.showGuideToolbarMask ? e.stepOptions.showGuideToolbarMask : this.state.showGuideToolbarMask,
    hideTwoLevelToolbar: e.stepOptions.hideTwoLevelToolbar ? e.stepOptions.hideTwoLevelToolbar : this.state.hideTwoLevelToolbar,
    hideNextbtn: !!e.stepOptions.hideNextbtn,
    isFinalStep: !!e.stepOptions.isFinalStep
})
}
}, {

key: "getShowStepTip",
value: function(e) {

    var t, n, i, o = e.stepOptions,
    a = !0;
    null  ! ==   (t = o.stepTip)  &&  void 0  ! ==   t  &&  t.ele  &&  "string"  ==  typeof(null   == =  (n = o.stepTip)  ||  void 0   == =  n ? void 0 : n.ele)  &&  (a = !!document.querySelector(null   == =  (i = o.stepTip)  ||  void 0   == =  i ? void 0 : i.ele));
    return a  &&  ("boolean"  ==  typeof o.showStepTip ? o.showStepTip : this.state.showStepTip)
}
}, {

key: "tabClick",
value: function(e) {

    9   == =  e.keyCode  &&  e.preventDefault()
}
}, {

key: "resizeStyle",
value: function() {

    this.forceUpdate()
}
}, {

key: "recoverStyle",
value: function() {

    var e = document.querySelector("#header"),
    t = document.querySelector(".guidecontainer"),
    n = document.querySelector(".sideMask1");
    document.removeEventListener("keydown", this.tabClick), window.removeEventListener("resize", this.resizeStyle);
    var i = f.HSApp.App.getApp();
    if (i.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).enableLeftMenu(), e.style.display = "block", t.style.display = "block", sessionStorage.removeItem("viewSwitchTip"), sessionStorage.removeItem("StylerTemplateTips"), this._localStorage.set("startup_performance_hint", "true"), this._localStorage.set("low_performance_hint", "true"), localStorage.showRenderHint = 0, n  &&  (n.style.top = "0px"), i.activeEnvironmentId   == =  HSFPConstants.Environment.Default) {

        var o = document.querySelector(".welcomecontainer");
        o  &&  (o.style.display = "block")
    }
i.hotkey.enable()
}
}, {

key: "nextStepTip",
value: function() {

    var e = this,
    t = this.state.nextStepTipArr.length;
    t > 1  &&  this.state.nextStepTipNum < t ? this.setState({

        nextStepTipNum: this.state.nextStepTipNum + 1
    }, (function() {

    $("canvas").trigger("focus")
})) : this.setState({

nextStepTipNum: 1,
nextStepTipArr: []
}, (function() {

e.state.nextStepTipCallBack(), $("canvas").trigger("focus")
}))
}
}, {

key: "mouseOverLeft",
value: function() {

    this.setState({

        hoverLeft: !0,
        hoverRight: !1
    })
}
}, {

key: "mouseOverRight",
value: function() {

    this.setState({

        hoverLeft: !1,
        hoverRight: !0
    })
}
}, {

key: "skipAll",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "skip",
    t = this.props.signalGuideToLog,
    n = f.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide),
    i = n.exitGuide("skip"  ! ==   e);
    this.recoverStyle(), t.dispatch({

        type: e
    });
var o = f.HSApp.Util.EventTrack.instance();
if ("finish"  ! ==   e  ||  n.isInCustomGuide) {

    var a = f.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin");
    a  &&  "render"   == =  f.HSApp.App.getApp().environmentManager.activeEnvironment.id  &&  a.exitRenderEnvironment();
    var r = f.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar),
    s = null  ==  r ? void 0 : r.getItem("toolBar_file/toolBar_new");
    s  &&  s.click();
    var l = {

        guide: "",
        hasAssetId: "",
        guidetype: ""
    },
c = f.HSApp.Util.Url.replaceParamsInUrl(l);
f.HSApp.Util.Url.addWindowHistoryState("newdesign", "", c), i  &&  i.stepNum  &&  i.stepAccurateNum  &&  (i.isCustomGuide  ||  o.track(f.HSApp.Util.EventGroupEnum.NewUserGuide, "skip_all_new_user_guide_event", {

    number: i.stepAccurateNum,
    step: i.stepNum
}), (0, g.createTip)(ResourceManager.getString("plugin_guide_skip_tip_info")))
} else o.track(f.HSApp.Util.EventGroupEnum.NewUserGuide, "finish_new_user_guide_event")
}
}, {

key: "calBuildBlocks",
value: function(e) {

    var t = e.element,
    n = e.topBlock,
    i = e.middleBlock,
    o = e.bottomBlock,
    a = document.querySelector(t);
    if (a) {

        var r = a.getBoundingClientRect(),
        s = {

            height: r.top - 50,
            zIndex: 4100
        },
    l = {

        height: r.height
    },
c = {

    width: r.left,
    zIndex: 4100
},
u = {

    width: r.width
},
d = {

    zIndex: 4100
},
p = {

    height: "1000px",
    zIndex: 4100
};
if (n  &&  (void 0  ! ==   n.height  &&  (s.height = r.top + n.height - 50), void 0  ! ==   s.zIndex  &&  (s.zIndex = n.zIndex)), i) {

    var h = i.middleLeftBlock,
    f = i.middleCenterBlock,
    g = i.middleRightBlock,
    m = i.height;
    void 0  ! ==   m  &&  (l.height = r.height + m), h  &&  (void 0  ! ==   h.width  &&  (c.width = r.left + h.width), void 0  ! ==   h.zIndex  &&  (c.zIndex = h.zIndex)), f  &&  (void 0  ! ==   f.width  &&  (u.width = r.width + f.width), void 0  ! ==   f.height  &&  (u.height = r.height + f.height)), g  &&  void 0  ! ==   g.zIndex  &&  (d.zIndex = g.zIndex)
}
return o  &&  (void 0  ! ==   o.height  &&  (p.height = o.height), void 0  ! ==   o.zIndex  &&  (p.zIndex = o.zIndex)), {

    topBlockStyle: s,
    middleBlockStyle: l,
    middleLeftBlockStyle: c,
    middleCenterBlockStyle: u,
    middleRightBlockStyle: d,
    bottomBlockStyle: p
}
}
}
}, {

key: "render",
value: function() {

    var e, t, n, i, o, a, r, s, l, f, g, m, v, y = this,
    b = this.state,
    _ = b.showGuide,
    C = b.stepTip,
    k = b.stepNum,
    x = b.buildBlocks,
    S = b.showNextStepTip,
    w = b.showGuideToolbarMask,
    T = b.nextStepTipArr,
    M = b.nextStepTipNum,
    P = b.showMask,
    E = b.maskZIndex,
    A = b.showMasks,
    H = b.stepCount,
    I = b.showStepTip,
    R = b.stepsTitle,
    D = b.hideTwoLevelToolbar,
    z = _ ? "show" : "hide";
    if (e = 0, t = 0, null  !=  C  &&  C.position  &&  C.ele   == =  document.querySelector("html")  &&  (e = C.position.top, t = C.position.left), n = "50px", w  &&  (n = "50px"), x) {

        var F = x  &&  this.calBuildBlocks(x);
        if (!F) return null;
        i = F.topBlockStyle, o = F.middleBlockStyle, a = F.middleLeftBlockStyle, r = F.middleCenterBlockStyle, s = F.middleRightBlockStyle, l = F.bottomBlockStyle
    }
if (S  &&  T  &&  T[M - 1]) {

    var O = T[M - 1];
    if (f = "", g = "", m = "", v = "", O.element  &&  O.position) {

        var L = document.querySelector(O.element),
        N = L  &&  L.getBoundingClientRect(),
        B = O.position.left,
        V = 0,
        G = O.position.top,
        U = 0;
        "string"  ==  typeof B  &&  ""  ! ==   B  &&  isFinite(B) ? V = parseInt(B, 0) : "unset"   == =  B ? V = 0 : Number.isFinite(B)  &&  (V = B), "string"  ==  typeof G  &&  ""  ! ==   G  &&  isFinite(G) ? U = parseInt(G, 0) : "unset"   == =  G ? U = 0 : Number.isFinite(G)  &&  (U = G), f = N  &&  N.left + Number(V), g = N  &&  N.top + Number(U)
    } else O.position  &&  (f = void 0  ! ==   O.position.left ? O.position.left : "", g = void 0  ! ==   O.position.top ? O.position.top : "", m = void 0  ! ==   O.position.right ? O.position.right : "", v = void 0  ! ==   O.position.bottom ? O.position.bottom : "")
}
return h.default.createElement("div", {

    className: "guideWrapper " + z
}, h.default.createElement("div", {

className: "guide-global"
}, w  &&  h.default.createElement("div", {

className: "guideToolbarMask"
}), P  &&  h.default.createElement("div", {

className: "guideMask",
style: {

    zIndex: E,
    top: n
}
}), A  &&  h.default.createElement("div", {

className: "guideMasks ".concat(D  &&  "guideMasks_twoleveltoolbar")
}, h.default.createElement("div", {

className: "leftMask"
}, h.default.createElement("div", {

className: "border"
})), h.default.createElement("div", {

className: "rightMask"
}, h.default.createElement("div", {

className: "border"
})), h.default.createElement("div", {

className: "topMask"
}, h.default.createElement("div", {

className: "border"
})), h.default.createElement("div", {

className: "bottomMask"
}, h.default.createElement("div", {

className: "border"
}))), h.default.createElement(u.default, {

isFinalStep: this.state.isFinalStep,
stepNum: k,
stepCount: H,
stepsTitle: R,
exitGuide: function(e) {

    return y.skipAll(e)
}
}), x  &&  h.default.createElement("div", {

className: "guide-build-block-top",
style: {

    height: i.height,
    zIndex: i.zIndex
}
}), x  &&  h.default.createElement("div", {

className: "guide-build-block-middle",
style: {

    height: o.height
}
}, h.default.createElement("div", {

className: "guide-build-block-middle-left",
style: {

    width: a.width,
    zIndex: a.zIndex
}
}), h.default.createElement("div", {

className: "guide-build-block-middle-center",
style: {

    width: r.width
}
}), h.default.createElement("div", {

className: "guide-build-block-middle-right",
style: {

    zIndex: s.zIndex
}
})), x  &&  h.default.createElement("div", {

className: "guide-build-block-bottom",
style: {

    height: l.height,
    zIndex: l.zIndex
}
}), h.default.createElement("div", {

className: "clear"
}), h.default.createElement(d.default, {

showStepTip: I,
stepTip: C,
top: e,
left: t
}), h.default.createElement(p.default, {

showNextStepTip: S,
nextStepTip: (0, c.debounce)(this.nextStepTip.bind(this), 500),
step: T  &&  T[M - 1],
position: {

    left: f,
    top: g,
    right: m,
    bottom: v
},
hideNextbtn: this.state.hideNextbtn
})))
}
}])
}(h.default.Component)
}
