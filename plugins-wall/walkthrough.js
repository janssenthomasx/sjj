/**
 * Module: Walkthrough
 * Original ID: 546568
 * Exports: Walkthrough
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Walkthrough = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = i(n(304883));
n(367400);
var d = n(678797);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.Walkthrough = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = p(this, t, [e])).totalImageNum = void 0,
        n.clickEmptyClose = void 0,
        n.timer = void 0,
        n.expired = void 0,
        n.slideTime = void 0,
        n.autoSlide = void 0,
        n.imgArrPlus = void 0,
        n.data = void 0;
        var i = e.data;
        return n.totalImageNum = 1,
        n.clickEmptyClose = !1,
        n.timer = void 0,
        n.expired = !1,
        n.slideTime = 3e3,
        n.autoSlide = !1,
        n.init(i),
        n.state = {

            currentIndex: n.totalImageNum > 1 ? 1 : 0,
            transitionDuration: .3
        },
    n.setTimer(),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "init",
        value: function(e) {

            var t = e.imgArr,
            n = e.clickEmptyClose,
            i = e.slideTime,
            o = e.autoSlide;
            this.data = e, Array.isArray(t)  &&  t.length > 1 ? (this.totalImageNum = t.length + 2, this.imgArrPlus = [t[t.length - 1]].concat((0, a.default)(t), [t[0]])) : Array.isArray(t)  &&  (this.imgArrPlus = t, this.totalImageNum = 1), void 0  ! ==   n  &&  (this.clickEmptyClose = n), this.slideTime = void 0  ! ==   i ? i : 3e3, this.autoSlide = void 0  ! ==   o  &&  o
        }
}, {

key: "componentDidMount",
value: function() {

    HSApp.App.getApp().userTrackLogger.push("welcome.walkthrough", {

        activeSection: "walkthrough",
        activeSectionName: "welcome-walkthrough",
        description: "进入欢迎页面walkthrough",
        clicksRatio: {

            id: "welcomeWalkthrough",
            name: "进入欢迎页面walkthrough"
        }
}, {

triggerType: "start"
})
}
}, {

key: "setTimer",
value: function(e) {

    var t = this;
    this.clearTimer();
    var n = !0;
    e  &&  void 0  ! ==   e.goRight  &&  (n = e.goRight), !1  ! ==   this.autoSlide  &&  1  ! ==   this.totalImageNum  &&  (this.timer = setInterval((function() {

        n ? t.goRight() : t.goLeft()
    }), this.slideTime))
}
}, {

key: "clearTimer",
value: function() {

    this.timer  &&  clearInterval(this.timer)
}
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    this.init(e.data), this.setState({

        currentIndex: this.totalImageNum > 1 ? 1 : 0
    }), this.setTimer(e.data)
}
}, {

key: "componentWillUnmount",
value: function() {

    this.clearTimer()
}
}, {

key: "goLeft",
value: function() {

    this.clearTimer();
    var e = !0,
    t = this.state.currentIndex;
    if (t  <=  0) this.slideTime = 0, e = !1, this.setState({

        currentIndex: this.totalImageNum - 2,
        transitionDuration: 0
    });
else {

    var n = this.data;
    n  &&  void 0  ! ==   n.slideTime  &&  (this.slideTime = n.slideTime), this.setState({

        currentIndex: t - 1,
        transitionDuration: .3
    })
}
this.setTimer({

    goRight: e
})
}
}, {

key: "goRightEventTrack",
value: function() {

    HSApp.App.getApp().userTrackLogger.push("welcome.walkthrough.nextPage", {

        activeSection: "walkthrough",
        activeSectionName: "welcome-walkthrough",
        description: "欢迎页面walkthrough, 点击下一页",
        clicksRatio: {

            id: "walkthroughNextPage",
            name: "进入欢迎页面walkthrough, 点击下一页"
        }
}, void 0)
}
}, {

key: "goRight",
value: function() {

    this.clearTimer();
    var e = this.state.currentIndex;
    if (e  >=  this.totalImageNum - 1) this.slideTime = 0, this.setState({

        currentIndex: 1,
        transitionDuration: 0
    });
else {

    var t = this.data;
    t  &&  void 0  ! ==   t.slideTime  &&  (this.slideTime = t.slideTime), this.setState({

        currentIndex: e + 1,
        transitionDuration: .3
    })
}
this.setTimer({

    goRight: !0
}), this.goRightEventTrack()
}
}, {

key: "barHover",
value: function(e) {

    this.clearTimer(), this.setState({

        currentIndex: e
    })
}
}, {

key: "closePopup",
value: function() {

    this.clearTimer();
    var e = document.querySelector("#welcomediv");
    e  &&  e.classList.remove("show-walkthrough");
    var t = document.getElementsByClassName("walkthrough-container");
    if (t  &&  t.length)
    for (var n = 0; n < t.length; n++) {

        var i = t.item(n);
        i.classList.add("hide-walkthrough"), this.props.data.enableShowWelcome  &&  i.classList.add("animate-hide")
    }
this.props.data.closeCallback  &&  this.props.data.closeCallback(), HSApp.App.getApp().userTrackLogger.push("welcome.walkthrough", {

    activeSection: "walkthrough",
    activeSectionName: "welcome-walkthrough",
    description: "关闭欢迎页面walkthrough",
    clicksRatio: {

        id: "closeWelcomeWalkthrough",
        name: "关闭欢迎页面walkthrough"
    }
}, {

triggerType: "end"
})
}
}, {

key: "imageClick",
value: function(e) {

    if (void 0  ! ==   e) {

        window.open(e, "_blank", "noopener=yes, noreferrer=yes");
        var t = new HSApp.Util.Storage(HSFPConstants.PluginType.Welcome);
        !t.get("user-open-survey")  &&  t.set("user-open-survey", "true"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.NewUserGuide, "walkthrough_open_new_tab_click_event", {

            sURL: e
        })
}
}
}, {

key: "render",
value: function() {

    var e = this;
    if (!0   == =  this.expired  ||  "true"   == =  this.expired) return null;
    var t = this.props.data,
    n = t.className,
    i = t.imgArr,
    a = this.state,
    o = a.currentIndex,
    r = "walkthrough-popup ";
    void 0  ! ==   n  &&  (r  +=  n);
    for (var l = {

        transform: "translate(-" + 900 * o + "px, 0px",
        transitionDuration: a.transitionDuration + "s",
        width: 100 * this.totalImageNum + "%"
    }, s = [], c = [], p = function() {

    var t = e.imgArrPlus[g],
    n = t.imgSrc,
    i = t.url,
    a = t.tip,
    o = t.title,
    r = t.description,
    l = t.buttonText,
    c = t.textColor,
    p = void 0   == =  c ? "white" : c,
    h = t.buttonColor,
    f = t.buttonTextColor,
    m = t.bottomText,
    v = "";
    i  &&  (v = " slideImageHover");
    var y = [];
    y = Array.isArray(n) ? n : [n], s.push(u.default.createElement("div", {

        className: "slider-images slider-images" + g + v,
        onClick: function() {

            return e.imageClick(i)
        }
}, u.default.createElement("div", {

className: "image-content ".concat(m ? "function-interview" : "")
}, u.default.createElement("img", {

key: g,
className: "slideImage ".concat("slideImage" + g),
src: y[0],
alt: ""
}), y[1]  &&  u.default.createElement("img", {

className: "slide-image-gif",
src: y[1],
alt: ""
}), u.default.createElement("div", {

className: "text-in-image-wrapper"
}, u.default.createElement("div", {

className: "text-in-image",
style: {

    color: p
}
}, a  &&  u.default.createElement("div", {

className: "little-tip"
}, a), o  &&  u.default.createElement("div", {

className: "title"
}, o), r  &&  u.default.createElement("div", {

className: "description"
}, r), l  &&  u.default.createElement("div", {

className: "button",
style: {

    background: h,
    color: f
}
}, u.default.createElement("div", {

className: "text"
}, l), u.default.createElement(d.IconfontView, {

showType: "hs_xian_go",
customStyle: {

    fontSize: "20px",
    color: f
}
}))))), u.default.createElement("div", {

className: "bottom"
}, m)))
}, g = 0; g < this.totalImageNum; g++) p();
var h = o - 1;
this.totalImageNum > 1  &&  (o  >=  this.totalImageNum - 1  ||  1   == =  o) ? h = 0 : this.totalImageNum > 1  &&  (0   == =  o  ||  o   == =  this.totalImageNum - 2)  &&  (h = this.totalImageNum - 3);
for (var f = i.length, m = function(t) {

    c.push(u.default.createElement("div", {

        key: t,
        onMouseEnter: function() {

            return e.barHover(t + 1)
        },
    onMouseLeave: function() {

        return e.setTimer()
    },
className: "bar bar" + t + (h   == =  t ? " current" : "")
}))
}, v = 0; v < f; v++) m(v);
return u.default.createElement("div", {

    className: r
}, u.default.createElement("div", {

className: "walkthrough-content"
}, u.default.createElement("div", {

className: "walkthrough-wrapper"
}, u.default.createElement("div", {

className: "image-wrapper",
style: l
}, s)), 1   == =  this.totalImageNum ? "" : u.default.createElement("div", {

className: "walkthrough-arrows"
}, u.default.createElement("div", {

className: "left-arrow arrow",
onClick: function() {

    return e.goLeft()
}
}, u.default.createElement(d.Icons, {

type: "hs_xiao_danjiantou_zuo"
})), u.default.createElement("div", {

className: "right-arrow arrow",
onClick: function() {

    return e.goRight()
}
}, u.default.createElement(d.Icons, {

type: "hs_xiao_danjiantou_you"
}))), 1   == =  this.totalImageNum ? "" : u.default.createElement("div", {

className: "walkthrough-navigation"
}, c)), u.default.createElement("div", {

className: "walkthrough-close-area",
onClick: function() {

    return e.closePopup()
}
}, u.default.createElement("div", {

className: "walkthrough-close-wrapper"
}, u.default.createElement("div", {

className: "walkthrough-close-text"
}, ResourceManager.getString("plugin_welcome_jump_over")), u.default.createElement(d.Icons, {

type: "hs_xiao_shuangjiantou_xia"
}))))
}
}])
}(u.default.Component)
}
