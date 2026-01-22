/**
 * Module: module_507291
 * Original ID: 507291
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
p = a(n(795868)),
d = n(390905);
n(950980);
a(n(7810)),
n(724403);
var g = a(n(622378)),
f = n(552169),
m = n(403381);

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
n(835543);
n(654847);
var v = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e])).onLoseFocus = n.onLoseFocus.bind(n),
        n.uixml = void 0,
        n._init(),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_init",
        value: function() {

            $("body").append('<div class="cameraUI vertical"><div class="midMask"></div></div>')
        }
}, {

key: "_$",
value: function(e) {

    return e ? $(".cameraUI").find(e) : $(".cameraUI")
}
}, {

key: "componentDidMount",
value: function() {

    $.capture($("body"), "mousedown", this.onLoseFocus)
}
}, {

key: "componentWillUnmount",
value: function() {

    $.unbindcapture($("body"), "mousedown", this.onLoseFocus)
}
}, {

key: "testIfInBounds",
value: function(e) {

    var t = !1;
    (["#np_navigator", ".camera-position"].forEach((function(n) {

        var a = $(n);
        (a.is(e.target)  ||  0  ! ==   a.has(e.target).length)  &&  (t = !0)
    })), 3   == =  e.which  &&  (t = !1), t)  ||  (HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.orbitview.Plugin").signalCameraPositionPopup.dispatch({

    isActive: !1
}), this.props.closeDialog());
return t
}
}, {

key: "onLoseFocus",
value: function(e) {

    e.clientX, e.clientY;
    this.props.isShown  &&  (this.testIfInBounds(e)  ||  e.preventDefault())
}
}, {

key: "_runAnimation",
value: function(e) {

    var t = this;
    if (this.props.isShown) {

        var n = (0, m.getApp)().getActive3DView().context.clientRect,
        a = 0,
        o = 0;
        $("#render_tab .main")  &&  (a = 238, o = 74);
        var i = n.width - a,
        r = n.height - o,
        l = (0, f.getClipBound)(i, r, !0);
        return new Promise((function(n, a) {

            t._$(".mask").remove(), t._$(".midMask").before("<div class='mask'></div>"), t._$(".canvasScreenShot").remove(), t._$(".midMask").before("<div class='canvasScreenShot'><img/></div>");
            var o = {

                top: l[1],
                left: l[0],
                width: l[2],
                height: l[3],
                position: "absolute"
            };
        t._$(".canvasScreenShot").css(o), t._$(".mask").css(o), t._$(".canvasScreenShot img").css({

            width: "100%",
            height: "100%",
            position: "absolute"
        }).attr("src", e);
    var i = 400,
    r = l[0],
    s = l[1],
    c = l[2],
    u = l[3],
    p = t;
    p.containerT = $("#header .navbar").height() + 1, t._$(".canvasScreenShot").animate({

        left: r,
        top: s,
        width: c,
        height: u
    }, i, (function() {

    c = f.snapshotWidth, u = f.snapshotHeight;
    $(".ver_line").offset();
    r = 0;
    var e = $(".ver_line");
    e  &&  e.offset()  &&  (s = e.offset().top - f.snapshotHeight), p._$(".canvasScreenShot").animate({

        left: r,
        top: s,
        width: c,
        height: u
    }, i, (function() {

    c = (u = 10) / f.snapshotHeight * f.snapshotWidth, r = (f.snapshotWidth - c) / 2;
    var e = $(".ver_line");
    e  &&  e.offset()  &&  (s = e.offset().top - u / 2), p._$(".canvasScreenShot").animate({

        left: r,
        top: s,
        width: c,
        height: u
    }, i, (function() {

    p._$(".canvasScreenShot").remove(), p._$(".mask").animate({

        opacity: 0
    }, i, (function() {

    p._$(".mask").remove(), setTimeout((function() {

        n()
    }), 200)
}))
}))
}))
}))
}))
}
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.isShown,
    a = t.isAnimation,
    o = t.createCameraHandler,
    i = t.isReadonly,
    r = void 0  ! ==   i  &&  i;
    return n ? React.createElement("div", {

        id: d.overlayId,
        className: "visible"
    }, React.createElement("div", {

    id: d.ngNavigatorId,
    className: "row item"
}, React.createElement(p.default, {

isReadonly: r
}), React.createElement("div", {

className: "ver_line"
}), React.createElement(g.default, {

isReadonly: r,
onCreate: function() {

    return o(e._runAnimation.bind(e))
},
isAnimation: a
}))) : null
}
}])
}(u.Component);
v.propTypes = {

    isShown: c.default.bool.isRequired,
    createCameraHandler: c.default.func.isRequired,
    closeDialog: c.default.func.isRequired
};
t.default = v
}
