/**
 * Module: module_143625
 * Original ID: 143625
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
c = a(n(316862)),
u = a(n(792800));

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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e])).app = void 0,
        n.cmdMgr = void 0,
        n.profileData = void 0,
        n.dirSelectedItem = void 0,
        n.mirSelectedUtem = void 0,
        n.state = {

            width: e.data.profileWidth,
            height: e.data.profileHeight,
            moldingPath: e.data.profile,
            offsetX: 1e3 * e.data.offsetX,
            offsetY: 1e3 * -e.data.offsetY,
            profileSizeX: e.data.profileSizeX,
            profileSizeY: e.data.profileSizeY
        },
    n.app = HSApp.App.getApp(),
    n.cmdMgr = n.app.cmdManager,
    n.profileData = e.data.profileData,
    n.dirSelectedItem = e.data.flipVertical ? 1 : 0,
    n.mirSelectedUtem = e.data.flipHorizontal ? 1 : 0,
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_renderMoldingLocation",
        value: function() {

            var e = "M".concat(-80, ", ", 0, " L").concat(80, ", ", 0, " M").concat(77, ", ", 2, " L").concat(80, ", ", 0, ", L").concat(77, ", ").concat(-2, "Z"),
            t = "M".concat(0, ", ", 80, " L", 0, ", ").concat(-80, " M").concat(-2, ", ").concat(-77, " L", 0, ", ").concat(-80, " L", 2, ", ").concat(-77, "Z");
            return React.createElement("g", {

                stroke: "rgb(151, 151, 151)",
                strokeWidth: "1"
            }, React.createElement("path", {

            d: e
        }), React.createElement("path", {

        d: t
    }))
}
}, {

key: "_renderMoldingIcon",
value: function() {

    var e = this.state.height / this.state.width,
    t = 0,
    n = 0;
    this.state.width  >=  this.state.height ? (t = 36, n = 36 * e) : this.state.width < this.state.height  &&  (n = 36, t = 36 / e);
    var a = 1   == =  this.mirSelectedUtem ? -t : t,
    o = 1   == =  this.dirSelectedItem ? -n : n;
    if (this.profileData.contentType) {

        var i = new HSCatalog.ContentType(this.profileData.contentType);
        i  &&  i.isTypeOf(HSCatalog.ContentTypeEnum.Baseboard  ||  i.isTypeOf(HSCatalog.ContentTypeEnum.Decoline))  &&  (o = 1   == =  this.dirSelectedItem ? n : -n)
    }
var r = Math.abs(a) / (1e3 * this.state.width),
l = Math.abs(o) / (1e3 * this.state.height),
s = r * this.state.offsetX,
c = l * this.state.offsetY,
u = this.props.data.profileData.seekId,
p = "";
return p = "".concat(this.state.moldingPath, "94373f9a-589d-46bd-b62d-6f881d551992"   == =  u  ||  "596c5b90-895f-4c53-883f-97d4cd2985b1"   == =  u ? "Z" : "L0.0, 0.0Z"), React.createElement("g", {

    stroke: "rgb(151, 151, 151)",
    strokeWidth: "0.05",
    fill: "none",
    transform: "translate(".concat(s, ", ").concat(c, ") scale(").concat(a, ", ").concat(o, ")")
}, React.createElement("path", {

d: p,
style: {

    transform: "rotate(0deg)"
}
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.molding,
    a = t.data,
    o = t.correctedParameter;
    this.dirSelectedItem = a.flipVertical ? 1 : 0, this.mirSelectedUtem = a.flipHorizontal ? 1 : 0;
    var i = {

        value: e.state.offsetX  ||  0,
        className: " mold-panel-slider-bar",
        options: {

            rules: {

                range: {

                    max: 200,
                    min: -200
                }
        },
    readOnly: !1
},
onValueChangeStart: function() {

    var t = e.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [n]);
    e.cmdMgr.execute(t)
},
onValueChange: function(t) {

    var n = t,
    a = Math.min(200 * e.state.width, 10);
    Math.abs(n) < a  &&  0  ! ==   n  &&  (n = 0), e.setState({

        offsetX: n
    });
var i = n / 1e3 + o.offsetX;
e.cmdMgr.receive("onParametersChange", {

    offsetX: i
})
},
onValueChangeEnd: function(t) {

    var n = t / 1e3 + o.offsetX;
    e.cmdMgr.receive("onParametersChangeEnd", {

        offsetX: n
    }), e.cmdMgr.complete()
}
},
r = {

    value: e.state.offsetY,
    className: " mold-panel-slider-bar",
    options: {

        rules: {

            range: {

                max: 200,
                min: -200
            }
    },
readOnly: !1
},
onValueChangeStart: function() {

    var t = e.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [n]);
    e.cmdMgr.execute(t)
},
onValueChange: function(t) {

    var n = t,
    a = Math.min(200 * e.state.height, 10);
    Math.abs(n) < a  &&  0  ! ==   n  &&  (n = 0), e.setState({

        offsetY: n
    });
var o = -n / 1e3;
e.cmdMgr.receive("onParametersChange", {

    offsetY: o
})
},
onValueChangeEnd: function(t) {

    var n = -t / 1e3;
    e.cmdMgr.receive("onParametersChangeEnd", {

        offsetY: n
    }), e.cmdMgr.complete()
}
};
return React.createElement("div", {

    className: "panel-body panel-molding-body"
}, React.createElement("div", {

className: "panel-molding-context"
}, React.createElement("div", {

className: "panel-molding-contnt"
}, React.createElement("div", {

className: "panel-molding-location"
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
style: {

    width: "160",
    height: "160"
},
viewBox: "-80 -80 160 160"
}, this._renderMoldingLocation(), this._renderMoldingIcon()))), React.createElement("div", {

className: "panel-molding-slider-x"
}, React.createElement(c.default, {

data: i
})), React.createElement("div", {

className: "panel-molding-slider-y"
}, React.createElement(u.default, {

data: r
}))))
}
}])
}(React.Component)
}
