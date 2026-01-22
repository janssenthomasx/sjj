/**
 * Module: module_622378
 * Original ID: 622378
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
c = a(n(304883)),
u = n(678797);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(950980);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e])).onCreateBtnClk = n.onCreateBtnClk.bind(n),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCreateBtnClk",
        value: function() {

            var e = this.props,
            t = e.isAnimation,
            n = e.isReadonly;
            t  ||  n  ||  (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Camera, "project_save_camera_position_event"), this.props.onCreate())
        }
}, {

key: "render",
value: function() {

    var e = this.props.isAnimation ? " animate" : " hidden",
    t = this.props.isAnimation ? "hidden" : "",
    n = this.props.isReadonly ? "createbtn-disable" : "";
    return c.default.createElement("div", {

        className: "createbtn ".concat(n),
        onClick: this.onCreateBtnClk
    }, c.default.createElement("div", {

    className: "create-loading ".concat(e)
}, c.default.createElement(u.IconfontView, {

showType: "hs_zhanshi_jiazai",
customStyle: {

    color: "#33353B",
    fontSize: "40px"
},
bgExtendSize: 0
})), c.default.createElement("div", {

className: "".concat(t, " create-icon")
}, c.default.createElement(u.IconfontView, {

showType: "hs_xian_tianjia",
customStyle: {

    color: "#33353B",
    fontSize: "26px"
}
})), c.default.createElement("div", {

className: "ctext ".concat(t)
}, ResourceManager.getString("project_save_camera_position")))
}
}])
}(c.default.Component)
}
