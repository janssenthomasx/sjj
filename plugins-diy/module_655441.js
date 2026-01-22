/**
 * Module: module_655441
 * Original ID: 655441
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
c = (a(n(326845)), a(n(627355)));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(835330);
n(563095);
var p = ["sideA",
    "sideB",
    "sideC",
    "sideD",
    "height",
    "elevation"];
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        d(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "getStatusBarItems_",
        value: function(e, t) {

            var n = [];
            return HSApp.Util.Entity.isTypeOf(HSConstants.ModelClass.NgCornerWindow, e)  &&  (n = this._getStatusBarItems(e, t)), n.filter((function(e) {

                return e
            }))
    }
}, {

key: "onCornerWindowFieldChanged_",
value: function(e, t, n, a) {

    var o = e.target;
    Object.values(p).includes(o.fieldName)  &&  a.update(this.getStatusBarItems_(t, n))
}
}, {

key: "onCornerWindowFlagChanged_",
value: function(e, t, n, a) {
}
}, {

key: "_getStatusBarItems",
value: function(e, t) {

    var n = this,
    a = this._getSizeProps(e),
    o = e[0],
    i = o.getSideRangeData(),
    r = HSApp.App.getApp(),
    l = [],
    s = e[0],
    c = {

        id: "heightInput",
        type: PropertyBarControlTypeEnum.lengthInput,
        order: 110,
        data: {

            label: ResourceManager.getString("plugin_cornerwindow_height"),
            name: "height",
            options: {

                rules: {

                    range: {

                        min: .001,
                        max: r.floorplan.global_wall_height3d
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
value: a.height,
onValueChange: function(e) {

    n._resizeCornerWindow(e.detail.value, p[4], o, t)
}
}
};
l.push(c);
var d = {

    id: "elevationInput",
    type: PropertyBarControlTypeEnum.lengthInput,
    order: 120,
    data: {

        label: ResourceManager.getString("plugin_elevation"),
        name: "elevation",
        options: {

            rules: {

                range: {

                    min: 0,
                    max: r.floorplan.global_wall_height3d
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.elevation,
onValueChange: function(e) {

    e.detail.value;
    n._resizeCornerWindow(e.detail.value, p[5], o, t)
}
}
};
l.push(d);
var u = s.instanceOf(HSConstants.ModelClass.NgBayWindow) ? ResourceManager.getString("plugin_baywindow_sidea") : ResourceManager.getString("plugin_cornerwindow_sidea"),
g = {

    id: "sideAInput",
    type: PropertyBarControlTypeEnum.lengthInput,
    order: 130,
    data: {

        label: u,
        name: "sidea",
        options: {

            rules: {

                range: {

                    min: i.sideARange.min,
                    max: i.sideARange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideA,
onValueChange: function(e) {

    n._resizeCornerWindow(e.detail.value, p[0], o, t)
}
}
};
l.push(g);
var f = s.instanceOf(HSConstants.ModelClass.NgBayWindow) ? ResourceManager.getString("plugin_baywindow_sideb") : ResourceManager.getString("plugin_cornerwindow_sideb"),
h = {

    id: "sideBInput",
    type: PropertyBarControlTypeEnum.lengthInput,
    order: 140,
    data: {

        label: f,
        name: "sideb",
        options: {

            rules: {

                range: {

                    min: i.sideBRange.min,
                    max: i.sideBRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideB,
onValueChange: function(e) {

    n._resizeCornerWindow(e.detail.value, p[1], o, t)
}
}
};
if (l.push(h), !s.instanceOf(HSConstants.ModelClass.NgBayWindow)) {

    var m = {

        id: "sideCInput",
        type: PropertyBarControlTypeEnum.lengthInput,
        order: 150,
        data: {

            label: ResourceManager.getString("plugin_cornerwindow_sidec"),
            name: "sidec",
            options: {

                rules: {

                    range: {

                        min: i.sideCRange.min,
                        max: i.sideCRange.max
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
value: a.sideC,
onValueChange: function(e) {

    n._resizeCornerWindow(e.detail.value, p[2], o, t)
}
}
};
l.push(m);
var y = {

    id: "sideDInput",
    type: PropertyBarControlTypeEnum.lengthInput,
    order: 160,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_sided"),
        name: "sided",
        options: {

            rules: {

                range: {

                    min: i.sideDRange.min,
                    max: i.sideDRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideD,
onValueChange: function(e) {

    n._resizeCornerWindow(e.detail.value, p[3], o, t)
}
}
};
l.push(y);
var _ = {

    type: PropertyBarControlTypeEnum.divider,
    order: 180
};
l.push(_)
}
return l
}
}, {

key: "_getSizeProps",
value: function(e) {

    var t = e[0];
    return t.instanceOf(HSConstants.ModelClass.NgBayWindow) ? {

        sideA: t.sideA,
        sideB: t.sideB,
        sideC: t.sideC,
        height: t.height,
        elevation: t.elevation
    } : {

    sideA: t.sideA,
    sideB: t.sideB,
    sideC: t.sideC,
    sideD: t.sideD,
    height: t.height,
    elevation: t.elevation
}
}
}, {

key: "_resizeCornerWindow",
value: function(e, t, n, a) {

    var o = {
    };
t  ==  p[0] ? (o.sideA = e, n.instanceOf(HSConstants.ModelClass.NgBayWindow)  &&  (o.sideC = e)) : t  ==  p[1] ? o.sideB = e : t  ==  p[2] ? o.sideC = e : t  ==  p[3] ? o.sideD = e : t  ==  p[4] ? o.height = e : t  ==  p[5]  &&  (o.elevation = e);
var i = a.createCommand(HSFPConstants.CommandType.EditCornerWindow, [n, o, !0]);
a.execute(i)
}
}])
}(c.default)
}
