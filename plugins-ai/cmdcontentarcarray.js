/**
 * Module: CmdContentArcArray
 * Original ID: 557333
 * Exports: CmdContentArcArray
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdContentArcArray = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(518193),
p = n(300025);

function d(e, t, n) {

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
t.CmdContentArcArray = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t)).app = void 0,
        n.session = void 0,
        n.arrayNum = 4,
        n.requestArr = [],
        n.content = void 0,
        n.hasHideContentPrecisionLocation = !1,
        n.content = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this.app = this.context.app, this.session = this.context.transManager.startSession(), this.app.appSettings.getViewItem("contentPrecisionLocation")  &&  (this.app.appSettings.setViewItem("contentPrecisionLocation", !1), this.hasHideContentPrecisionLocation = !0), this.showSecondToolbar(!1)
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "cancel":
        this.onESC();
        break;
        case "keydown":
        null  !=  n  &&  n.keyCode  &&  27   == =  n.keyCode  &&  this.onESC(), null  !=  n  &&  n.keyCode  &&  13   == =  n.keyCode  &&  this.handleComplete();
        break;
        case "numchange":
        (null  ==  n ? void 0 : n.number)  &&  this.updateArrayNum(n.number);
        break;
        case "enter":
        this.applyArcArray(n);
        break;
        case "complete":
        this.handleComplete();
        break;
        default:
        return !!(a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
var a, o, i, r, c;
return !0
}
}, {

key: "updateArrayNum",
value: function(e) {

    this.arrayNum = e
}
}, {

key: "applyArcArray",
value: function(e) {

    var t = this,
    n = (0, p.getSelectedInJSON)([this.content]);
    if (n) {

        var a = this.content.metadata,
        o = new Map;
        o.set(a.id, a);
        var i = n.data.filter((function(e) {

            return [t.content].find((function(t) {

                return e.id   == =  t.id
            }))
    }));
this.addContents(i, n, o, e)
}
}
}, {

key: "addContents",
value: function(e, t, n, a) {

    for (var o = this, i = this.app.floorplan, r = a.position, l = a.rotation, s = function(a) {

        e.forEach((function(e) {

            o.addContent(e, t, i, n, r[a], l[a])
        }))
}, c = 0; c < this.arrayNum - 1; c++) s(c)
}
}, {

key: "addContent",
value: function(e, t, n, a, o, i) {

    var r = this.context.transManager.createRequest(HSFPConstants.RequestType.PasteContent, [{

            dataContent: e,
            contentsJSON: t,
            floorplan: n,
            productsMap: a,
            position: o,
            entity: this.content,
            rotation: i
        }]);
this.requestArr.push(r), this.context.transManager.commit(r)
}
}, {

key: "onESC",
value: function() {

    this.session.abort(), this.app.cmdManager.cancel(this)
}
}, {

key: "handleComplete",
value: function() {

    u.HSApp.Selection.Manager.unselectAll(), this.requestArr.length > 0  &&  this.session.commit(), this.app.cmdManager.complete(this)
}
}, {

key: "onCleanup",
value: function() {

    this.hasHideContentPrecisionLocation  &&  this.app.appSettings.setViewItem("contentPrecisionLocation", !0), this.showSecondToolbar(!0)
}
}, {

key: "getDescription",
value: function() {

    return "圆弧阵列"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: "contentEdit",
        activeSectionName: "模型操作",
        clicksRatio: {

            id: "contentArcArray",
            name: "圆弧阵列"
        }
}
}
}, {

key: "showSecondToolbar",
value: function(e) {

    var t = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar);
    t  &&  t.showSecondToolbar(e)
}
}])
}(u.HSApp.Cmd.Command)
}
