/**
 * Module: SwitchView
 * Original ID: 880026
 * Exports: SwitchView
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SwitchView = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(304883),
u = o(n(166861));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(414117);
t.SwitchView = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t, [e]))._app = void 0,
        n._app = HSApp.App.getApp(),
        n.state = {

            currViewMode: n._app.primaryViewMode
        },
    n.handleSwitch = n.handleSwitch.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "handleSwitch",
        value: function(e) {

            this._app.is2DViewActive()  &&  "3d"   == =  e ? this._app.switchTo3DView() : this._app.is2DViewActive()  ||  "2d"  ! ==   e  ||  this._app.switchTo2DView(), this.setState({

                currViewMode: this._app.primaryViewMode
            })
    }
}, {

key: "render",
value: function() {

    var e = this;
    return React.createElement("div", {

        className: "spark_pic_switch-view-container "
    }, React.createElement("div", {

    className: (0, u.default)("switch-item", {

        "switch-active": this._app.is2DViewActive()
    }),
onClick: function() {

    return e.handleSwitch("2d")
}
}, "2D"), React.createElement("div", {

className: (0, u.default)("switch-item switch-3d", {

    "switch-active": this._app.is3DViewActive()
}),
onClick: function() {

    return e.handleSwitch("3d")
}
}, "3D"))
}
}])
}(c.Component)
}
