/**
 * Module: module_561685
 * Original ID: 561685
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(713688)),
    c = i(n(690294)),
    u = i(n(623364)),
    d = i(n(641389)),
    p = i(n(612218));

    function g(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
HSApp.Util.Core.define("hsw.plugin.userguide").cardTypeEnum = {

    workflow: "workflow",
    command: "commandkeys"
};
var f = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = g(this, t, [{

                name: "User Guide plugin",
                description: "provide user guide for floorplan",
                dependencies: []
            }])).storageName = "userGuideData",
    e.signalSkipBtnClicked = u.default.signalSkipBtnClicked,
    e.baseUrl = HSApp.PartnerConfig.RES_BASEPATH  ||  HSApp.Config.RES_BASEPATH  ||  "",
    e.baseUrl  +=  "v2/",
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            var n, i, a, o, r;
            (n = t, i = "onActive", a = this, o = 3, r = (0, s.default)((0, l.default)(1 & o ? n.prototype : n), i, a), 2 & o  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(a, e)
            } : r)([e]);
        var c = e.app,
        u = c.cmdManager;
        this.locale = c.appParams.locale, this.init(), this.signalSkipBtnClicked.listen(this.skipbtnClicked, this), u.signalCommandStarted.listen(this.commandStart, this), u.signalCommandTerminated.listen(this.commandEnded, this), c.selectionManager.signalSelectionChanged.listen(this.onSelectionChanged, this), c.signalViewActivated.listen(this.updateView, this), c.appSettings.signalValueChanged.listen(this.onAppSettingsChanged, this)
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "init",
value: function() {

    var e = this,
    t = this.locale  ||  ("fp"   == =  HSApp.App.getApp().appParams.tenant ? "en_US" : "zh_CN"),
    n = "guide_".concat(t, ".json"),
    i = "".concat(this.baseUrl, "userguide/").concat(n, "?rand=").concat(Math.random());
    NWTK.ajax.get(i).then((function(t) {

        e.steps = t
    }))
}
}, {

key: "updateView",
value: function(e) {

    "svg"   == =  e.data.newView.name  &&  this.close()
}
}, {

key: "onAppSettingsChanged",
value: function(e) {

    "boxSelectEnabled"   == =  e.data.fieldName  &&  e.data.value  &&  this.showCardViewer({

        key: "windowselect"
    })
}
}, {

key: "onSelectionChanged",
value: function(e) {

    var t = e.target.selected(!0);
    if (1   == =  t.length) {

        var n = t[0];
        if (n instanceof HSCore.Model.Door  ||  n instanceof HSCore.Model.Window) {

            this.showCardViewer({

                key: "adddoorandwindow"
            })
    }
}
}
}, {

key: "setStorage",
value: function(e, t) {

    u.default.initStorage(e), u.default.storage[e].set(e, t)
}
}, {

key: "getStorage",
value: function(e) {

    return u.default.getStorage(e)
}
}, {

key: "clearStorage",
value: function(e) {

    u.default.clearStorage(e)
}
}, {

key: "resetGuideStorage",
value: function() {

    this.clearStorage(this.storageName)
}
}, {

key: "isFirstTime",
value: function(e) {

    var t = this.getStorage(this.storageName),
    n = hsw.plugin.userguide.cardTypeEnum.command;
    return (!t  ||  !t[n])  &&  (!t  ||  !t[e])
}
}, {

key: "skipbtnClicked",
value: function(e) {

    var t = {
    };
if (e.data.key   == =  hsw.plugin.userguide.cardTypeEnum.workflow) return null;
t[hsw.plugin.userguide.cardTypeEnum.command] = !0, u.default.initStorage(this.storageName), u.default.storage.userGuideData.set(this.storageName, t), this.workflow = void 0
}
}, {

key: "moveSnap",
value: function(e) {

    if (!this.isFirstTime("movesnap")) return null;
    this.showCardViewer({

        key: "movesnap"
    })
}
}, {

key: "commandStart",
value: function(e) {

    var t = e.data.cmd,
    n = t.type;
    t.signalMoveSnapped  &&  t.signalMoveSnapped.listen(this.moveSnap, this), t.mode  &&  (n = n + "." + t.mode), [HSFPConstants.CommandType.EditMaterial, HSFPConstants.CommandType.Decoration].includes(n)  &&  !t.entity  &&  (n = "hsw.plugin.wallstyle");
    var i = {

        key: n
    };
if (!this.isFirstTime(n)) return null;
this.showCardViewer(i)
}
}, {

key: "commandEnd",
value: function(e) {

    var t = e.data.cmd,
    n = t.type;
    [HSFPConstants.CommandType.EditMaterial, HSFPConstants.CommandType.Decoration].includes(n)  &&  this.close(), t.signalMoveSnapped  &&  t.signalMoveSnapped.unlisten(this.moveSnap, this)
}
}, {

key: "commandEnded",
value: function(e) {

    var t = e.data.cmd,
    n = t.type,
    i = t.isCommitted;
    n  ! ==   HSFPConstants.CommandType.CreateFreeformNGWall  ||  i  ||  this.close()
}
}, {

key: "close",
value: function() {

    this.workflow  &&  this.workflow.close()
}
}, {

key: "getGuideMessage",
value: function(e) {

    return this.steps ? this.steps[e] : null
}
}, {

key: "showCardViewer",
value: function(e) {

    var t = this;
    if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedModeling) {

        this.key = e ? e.key : hsw.plugin.userguide.cardTypeEnum.command;
        var n = this.key,
        i = e  &&  e.step ? e.step : this.getGuideMessage(n);
        if (!i  ||  !n) return null;
        if (this.workflow = ReactDOM.render(React.createElement(p.default, {

            viewertitle: i.title,
            isfixedheight: !1,
            skipmsg: i.skip,
            btntext: i.btntext,
            keytype: n,
            position: {

                right: 10,
                bottom: 57
            },
        actioncall: function() {

            t.workflow.close()
        },
    contents: i.contents,
    baseurl: this.baseUrl
}), document.querySelector(".guidecontainer")), n   == =  hsw.plugin.userguide.cardTypeEnum.command) return !1;
var a = this.getStorage(this.storageName),
o = {
};
o[n] = !0, a ? a[n] = !0 : a = o, this.setStorage(this.storageName, a)
}
}
}, {

key: "showWorkFlowGuide",
value: function(e) {

    this.key = e ? e.key : hsw.plugin.userguide.cardTypeEnum.workflow;
    var t = this.key,
    n = e  &&  e.steps ? e.steps : this.getGuideMessage(t);
    ReactDOM.render(React.createElement(d.default, {

        steps: n,
        keytype: t,
        baseurl: this.baseUrl
    }), document.querySelector(".guidecontainer"))
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.userguide.Plugin", f)
}
