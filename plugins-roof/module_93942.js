/**
 * Module: module_93942
 * Original ID: 93942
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
u = n(500992),
c = n(678797);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var f = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t, [e])).state = {

            fullscreen: n.isFullScreen()
        },
    n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            $(window).resize((function() {

                e.isFullScreen() ? e.setState({

                    fullscreen: !0
                }) : e.setState({

                fullscreen: !1
            })
    }))
}
}, {

key: "isFullScreen",
value: function() {

    return document.fullScreenElement  &&  null  ! ==   document.fullScreenElement  ||  document.mozFullScreen  ||  document.webkitIsFullScreen
}
}, {

key: "requestFullScreen",
value: function(e) {

    e.requestFullscreen ? e.requestFullscreen() : e.msRequestFullscreen ? e.msRequestFullscreen() : e.mozRequestFullScreen ? e.mozRequestFullScreen() : e.webkitRequestFullscreen  &&  e.webkitRequestFullscreen(), this.setState({

        fullscreen: !0
    })
}
}, {

key: "exitFullScreen",
value: function() {

    document.exitFullscreen ? document.exitFullscreen() : document.msExitFullscreen ? document.msExitFullscreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.webkitExitFullscreen  &&  document.webkitExitFullscreen(), this.setState({

        fullscreen: !1
    })
}
}, {

key: "toggleFullScreen",
value: function() {

    this.isFullScreen() ? this.exitFullScreen() : this.requestFullScreen(document.documentElement)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.fullscreen,
    n = this.props.customStyle,
    a = void 0   == =  n ? {

        fontSize: "20px"
    } : n;
return React.createElement("div", {

    className: "full-screen-content",
    onClick: function() {

        return e.toggleFullScreen()
    }
}, React.createElement(u.Tooltip, {

placement: "bottom",
overlayClassName: "tooltip-full-screen",
title: t ? ResourceManager.getString("toolbar_esc_fullscreen") : ResourceManager.getString("toolbar_fullscreen"),
color: "dark"
}, React.createElement("div", {

className: "full-screen"
}, React.createElement(c.IconfontView, {

showType: t ? "hs_mian_tuichuquanping" : "hs_mian_quanping",
customStyle: a,
clickColor: "#396EFE",
className: "full-screen-icons"
}))))
}
}])
}(React.Component);
t.default = function() {

    return (0, o.default)((function e(t, n) {

        (0, r.default)(this, e), this.order = 1100
    }), [{

        key: "getRenderItem",
        value: function(e) {

            return React.createElement(f, {

                customStyle: e
            })
    }
}])
}()
}
